from fastapi import FastAPI, APIRouter, HTTPException, Depends, status, UploadFile, File, Query
from fastapi.staticfiles import StaticFiles
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from pathlib import Path
from bson import ObjectId
from typing import List, Optional
import os
import logging
import shutil
from datetime import datetime

from backend.models import (
    UserCreate, UserLogin, UserResponse, Token,
    Category, CategoryResponse,
    ListingCreate, ListingUpdate, ListingResponse, Location,
    MessageCreate, Message
)

from backend.auth import (
    get_password_hash, verify_password, create_access_token,
    get_current_user, get_optional_user
)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create uploads directory
UPLOAD_DIR = ROOT_DIR / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)

# Create the main app
app = FastAPI()

# Mount static files
app.mount("/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# ==================== HELPER FUNCTIONS ====================

async def get_user_by_email(email: str):
    return await db.users.find_one({"email": email})

async def get_user_by_id(user_id: str):
    if not ObjectId.is_valid(user_id):
        return None
    return await db.users.find_one({"_id": ObjectId(user_id)})

async def format_listing_response(listing: dict, user_id: Optional[str] = None) -> dict:
    """Format listing with populated data"""

    # Get category
    category = await db.categories.find_one({"_id": listing["categoryId"]})
    category_name = category["name"] if category else "Unknown"

    # Get subcategory if exists
    sub_category_name = None
    if listing.get("subCategoryId"):
        sub_category = await db.categories.find_one({"_id": listing["subCategoryId"]})
        sub_category_name = sub_category["name"] if sub_category else None

    # Get seller
    seller = await db.users.find_one({"_id": listing["sellerId"]})
    seller_data = {
        "name": seller["name"] if seller else "Unknown",
        "phone": seller.get("phone", "N/A") if seller else "N/A",
        "isVerified": seller.get("isVerified", False) if seller else False
    }

    # Check if favorited by current user
    is_favorite = False
    if user_id and ObjectId.is_valid(user_id):
        favorite = await db.favorites.find_one({
            "userId": ObjectId(user_id),
            "listingId": listing["_id"]
        })
        is_favorite = favorite is not None

    # Format location
    location_str = listing["location"]["city"]
    if listing["location"].get("district"):
        location_str += f", {listing['location']['district']}"

    return {
        "id": str(listing["_id"]),
        "title": listing["title"],
        "description": listing["description"],
        "price": listing.get("price"),
        "category": category_name,
        "subCategory": sub_category_name,
        "location": location_str,
        "images": listing.get("images", []),
        "features": listing.get("features", {}),
        "seller": seller_data,
        "views": listing.get("views", 0),
        "isUrgent": listing.get("isUrgent", False),
        "status": listing.get("status", "active"),
        "date": listing["createdAt"].isoformat()
            if isinstance(listing["createdAt"], datetime)
            else listing["createdAt"],
        "isFavorite": is_favorite
    }