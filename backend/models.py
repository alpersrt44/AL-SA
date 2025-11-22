from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict, Any
from datetime import datetime
from bson import ObjectId

# Custom ObjectId type for Pydantic
class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid objectid")
        return ObjectId(v)

    @classmethod
    def __modify_schema__(cls, field_schema):
        field_schema.update(type="string")

# User Models
class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    phone: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class User(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    name: str
    email: EmailStr
    phone: Optional[str] = None
    isVerified: bool = False
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class UserResponse(BaseModel):
    id: str
    name: str
    email: str
    phone: Optional[str] = None
    isVerified: bool

# Category Models
class Category(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    name: str
    slug: str
    icon: str
    color: str
    parentId: Optional[PyObjectId] = None

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class CategoryResponse(BaseModel):
    id: str
    name: str
    slug: str
    icon: str
    color: str
    parentId: Optional[str] = None

# Listing Models
class Location(BaseModel):
    city: str
    district: Optional[str] = None

class ListingCreate(BaseModel):
    title: str
    description: str
    price: Optional[float] = None
    categoryId: str
    subCategoryId: Optional[str] = None
    location: Location
    images: List[str] = []
    features: Dict[str, str] = {}
    isUrgent: bool = False

class ListingUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    location: Optional[Location] = None
    images: Optional[List[str]] = None
    features: Optional[Dict[str, str]] = None
    isUrgent: Optional[bool] = None
    status: Optional[str] = None

class Listing(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    title: str
    description: str
    price: Optional[float] = None
    categoryId: PyObjectId
    subCategoryId: Optional[PyObjectId] = None
    location: Location
    images: List[str] = []
    features: Dict[str, str] = {}
    sellerId: PyObjectId
    views: int = 0
    isUrgent: bool = False
    status: str = "active"  # active, sold, expired
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class ListingResponse(BaseModel):
    id: str
    title: str
    description: str
    price: Optional[float] = None
    category: str
    subCategory: Optional[str] = None
    location: str
    images: List[str]
    features: Dict[str, str]
    seller: Dict[str, Any]
    views: int
    isUrgent: bool
    status: str
    date: str
    isFavorite: bool = False

# Favorite Models
class Favorite(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    userId: PyObjectId
    listingId: PyObjectId
    createdAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

# Message Models
class MessageCreate(BaseModel):
    listingId: str
    receiverId: str
    message: str

class Message(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    listingId: PyObjectId
    senderId: PyObjectId
    receiverId: PyObjectId
    message: str
    isRead: bool = False
    createdAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

# Token Models
class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse
