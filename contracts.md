# Sahibinden.com Clone - API Contracts & Integration Plan

## Mock Data to Replace
Currently using `/app/frontend/src/mock/mockData.js` with:
- categories (8 categories with icons and slugs)
- subCategories (mapped to category slugs)
- listings (6 sample listings with images, features, seller info)
- cities (81 Turkish cities)

## Database Models

### 1. User Model
```python
{
  _id: ObjectId,
  name: str,
  email: str (unique, indexed),
  password: str (hashed),
  phone: str,
  isVerified: bool,
  createdAt: datetime,
  updatedAt: datetime
}
```

### 2. Category Model
```python
{
  _id: ObjectId,
  name: str,
  slug: str (unique, indexed),
  icon: str,
  color: str,
  parentId: ObjectId (optional, for subcategories)
}
```

### 3. Listing Model
```python
{
  _id: ObjectId,
  title: str,
  description: str,
  price: float (optional),
  category: ObjectId (ref: Category),
  subCategory: ObjectId (ref: Category, optional),
  location: {
    city: str,
    district: str
  },
  images: [str],
  features: dict,
  seller: ObjectId (ref: User),
  views: int,
  isUrgent: bool,
  status: str (active, sold, expired),
  createdAt: datetime,
  updatedAt: datetime
}
```

### 4. Favorite Model
```python
{
  _id: ObjectId,
  user: ObjectId (ref: User),
  listing: ObjectId (ref: Listing),
  createdAt: datetime
}
```

### 5. Message Model
```python
{
  _id: ObjectId,
  listing: ObjectId (ref: Listing),
  sender: ObjectId (ref: User),
  receiver: ObjectId (ref: User),
  message: str,
  isRead: bool,
  createdAt: datetime
}
```

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/me` - Get current user

### Categories
- GET `/api/categories` - Get all categories
- GET `/api/categories/:slug` - Get category by slug
- GET `/api/categories/:slug/subcategories` - Get subcategories

### Listings
- GET `/api/listings` - Get all listings (with filters: category, city, price, search)
- GET `/api/listings/:id` - Get listing by ID (increment views)
- POST `/api/listings` - Create new listing (auth required)
- PUT `/api/listings/:id` - Update listing (auth required, owner only)
- DELETE `/api/listings/:id` - Delete listing (auth required, owner only)
- GET `/api/listings/user/:userId` - Get user's listings

### Favorites
- GET `/api/favorites` - Get user's favorites (auth required)
- POST `/api/favorites/:listingId` - Add to favorites (auth required)
- DELETE `/api/favorites/:listingId` - Remove from favorites (auth required)

### Messages
- GET `/api/messages` - Get user's messages (auth required)
- POST `/api/messages` - Send message (auth required)
- PUT `/api/messages/:id/read` - Mark as read (auth required)

### Upload
- POST `/api/upload` - Upload images (auth required, chunked upload)

### Cities
- GET `/api/cities` - Get all cities (static data)

## Frontend Integration Changes

### Files to Update:
1. `/app/frontend/src/services/api.js` - Create API service layer
2. `/app/frontend/src/pages/HomePage.jsx` - Fetch real listings
3. `/app/frontend/src/pages/CategoryPage.jsx` - Fetch filtered listings
4. `/app/frontend/src/pages/ListingDetailPage.jsx` - Fetch listing details
5. `/app/frontend/src/pages/AddListingPage.jsx` - Submit to backend
6. `/app/frontend/src/pages/LoginPage.jsx` - Real authentication
7. `/app/frontend/src/pages/RegisterPage.jsx` - Real registration
8. `/app/frontend/src/pages/ProfilePage.jsx` - Fetch user's listings

### Authentication Flow:
- Use JWT tokens stored in localStorage
- Add token to axios headers for protected routes
- Redirect to login if unauthorized

### Image Upload:
- Chunked upload for large files
- Store in `/app/backend/uploads/` directory
- Serve via static file endpoint

## Implementation Order:
1. Create database models
2. Seed categories data
3. Create authentication endpoints
4. Create listing CRUD endpoints
5. Create favorite/message endpoints
6. Create upload endpoint
7. Update frontend to use API service
8. Test all features
9. Deploy
