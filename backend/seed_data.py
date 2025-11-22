import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from pathlib import Path
import os

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

categories_data = [
    {'name': 'Emlak', 'slug': 'emlak', 'icon': 'Home', 'color': '#3b82f6', 'parentId': None},
    {'name': 'Vasıta', 'slug': 'vasita', 'icon': 'Car', 'color': '#10b981', 'parentId': None},
    {'name': 'İkinci El ve Sıfır Alışveriş', 'slug': 'alisveris', 'icon': 'ShoppingBag', 'color': '#f59e0b', 'parentId': None},
    {'name': 'İş İlanları', 'slug': 'is-ilanlari', 'icon': 'Briefcase', 'color': '#8b5cf6', 'parentId': None},
    {'name': 'Hizmetler', 'slug': 'hizmetler', 'icon': 'Wrench', 'color': '#ec4899', 'parentId': None},
    {'name': 'Özel Ders Verenler', 'slug': 'ozel-ders', 'icon': 'GraduationCap', 'color': '#06b6d4', 'parentId': None},
    {'name': 'Hayvanlar Alemi', 'slug': 'hayvanlar', 'icon': 'Dog', 'color': '#84cc16', 'parentId': None},
    {'name': 'Yedek Parça & Aksesuar', 'slug': 'yedek-parca', 'icon': 'Cog', 'color': '#6366f1', 'parentId': None},
]

async def seed_categories():
    # Clear existing categories
    await db.categories.delete_many({})
    
    # Insert main categories
    result = await db.categories.insert_many(categories_data)
    print(f"Inserted {len(result.inserted_ids)} main categories")
    
    # Get IDs for subcategories
    emlak = await db.categories.find_one({'slug': 'emlak'})
    vasita = await db.categories.find_one({'slug': 'vasita'})
    alisveris = await db.categories.find_one({'slug': 'alisveris'})
    
    # Insert subcategories
    subcategories = [
        # Emlak subcategories
        {'name': 'Konut', 'slug': 'konut', 'icon': 'Home', 'color': '#3b82f6', 'parentId': emlak['_id']},
        {'name': 'İş Yeri', 'slug': 'is-yeri', 'icon': 'Building', 'color': '#3b82f6', 'parentId': emlak['_id']},
        {'name': 'Arsa', 'slug': 'arsa', 'icon': 'Landmark', 'color': '#3b82f6', 'parentId': emlak['_id']},
        
        # Vasıta subcategories
        {'name': 'Otomobil', 'slug': 'otomobil', 'icon': 'Car', 'color': '#10b981', 'parentId': vasita['_id']},
        {'name': 'Arazi, SUV & Pickup', 'slug': 'arazi-suv-pickup', 'icon': 'Truck', 'color': '#10b981', 'parentId': vasita['_id']},
        {'name': 'Motosiklet', 'slug': 'motosiklet', 'icon': 'Bike', 'color': '#10b981', 'parentId': vasita['_id']},
        
        # Alışveriş subcategories
        {'name': 'Elektronik', 'slug': 'elektronik', 'icon': 'Laptop', 'color': '#f59e0b', 'parentId': alisveris['_id']},
        {'name': 'Bilgisayar', 'slug': 'bilgisayar', 'icon': 'Monitor', 'color': '#f59e0b', 'parentId': alisveris['_id']},
        {'name': 'Cep Telefonu', 'slug': 'cep-telefonu', 'icon': 'Smartphone', 'color': '#f59e0b', 'parentId': alisveris['_id']},
    ]
    
    result = await db.categories.insert_many(subcategories)
    print(f"Inserted {len(result.inserted_ids)} subcategories")
    
    # Create indexes
    await db.categories.create_index('slug', unique=True)
    await db.users.create_index('email', unique=True)
    await db.listings.create_index([('createdAt', -1)])
    await db.listings.create_index([('categoryId', 1)])
    await db.favorites.create_index([('userId', 1), ('listingId', 1)], unique=True)
    
    print("Indexes created successfully")
    print("Database seeding completed!")

if __name__ == "__main__":
    asyncio.run(seed_categories())
    client.close()
