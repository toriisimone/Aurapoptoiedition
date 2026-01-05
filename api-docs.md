# Cloud Luxury Beauty API Documentation

Base URL: `http://localhost:3000/api`

## Authentication

Most endpoints require authentication via JWT token in the Authorization header:
```
Authorization: Bearer <access_token>
```

### Endpoints

#### Register
- **POST** `/auth/register`
- **Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

#### Login
- **POST** `/auth/login`
- **Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```
- **Response:**
```json
{
  "accessToken": "...",
  "refreshToken": "...",
  "user": { ... }
}
```

#### Refresh Token
- **POST** `/auth/refresh`
- **Body:**
```json
{
  "refreshToken": "..."
}
```

#### Logout
- **POST** `/auth/logout`
- **Headers:** Authorization required

## Products

#### Get All Products
- **GET** `/products`
- **Query Params:**
  - `page` (number, default: 1)
  - `limit` (number, default: 20)
  - `category` (string)
  - `search` (string)
  - `minPrice` (number)
  - `maxPrice` (number)
  - `featured` (boolean)
  - `sortBy` (string: "price", "name", "createdAt")
  - `sortOrder` (string: "asc", "desc")

#### Get Product by ID
- **GET** `/products/:id`

#### Create Product (Admin)
- **POST** `/products`
- **Body:**
```json
{
  "name": "Product Name",
  "description": "Product description",
  "price": 29.99,
  "categoryId": 1,
  "images": ["url1", "url2"],
  "featured": true,
  "stock": 100,
  "variants": [
    {
      "name": "Shade",
      "value": "Rose Gold",
      "price": 29.99,
      "stock": 50
    }
  ]
}
```

#### Update Product (Admin)
- **PUT** `/products/:id`

#### Delete Product (Admin)
- **DELETE** `/products/:id`

## Categories

#### Get All Categories
- **GET** `/categories`

#### Get Category by ID
- **GET** `/categories/:id`

#### Create Category (Admin)
- **POST** `/categories`
- **Body:**
```json
{
  "name": "Makeup",
  "description": "Makeup products",
  "image": "url"
}
```

#### Update Category (Admin)
- **PUT** `/categories/:id`

#### Delete Category (Admin)
- **DELETE** `/categories/:id`

## Coupons

#### Get All Coupons (Active)
- **GET** `/coupons`
- **Query Params:**
  - `code` (string)

#### Get Coupon by ID
- **GET** `/coupons/:id`

#### Create Coupon (Admin)
- **POST** `/coupons`
- **Body:**
```json
{
  "code": "SAVE20",
  "type": "percentage",
  "value": 20,
  "minPurchase": 50,
  "maxDiscount": 100,
  "categoryId": 1,
  "expiresAt": "2024-12-31T23:59:59Z",
  "active": true
}
```

#### Update Coupon (Admin)
- **PUT** `/coupons/:id`

#### Delete Coupon (Admin)
- **DELETE** `/coupons/:id`

#### Validate Coupon
- **POST** `/coupons/validate`
- **Body:**
```json
{
  "code": "SAVE20",
  "cartTotal": 100,
  "categoryIds": [1, 2]
}
```

## Cart

#### Get Cart
- **GET** `/cart`
- **Headers:** Authorization required

#### Add to Cart
- **POST** `/cart/items`
- **Body:**
```json
{
  "productId": 1,
  "variantId": 1,
  "quantity": 2
}
```

#### Update Cart Item
- **PUT** `/cart/items/:id`
- **Body:**
```json
{
  "quantity": 3
}
```

#### Remove from Cart
- **DELETE** `/cart/items/:id`

#### Clear Cart
- **DELETE** `/cart`

## Orders

#### Get User Orders
- **GET** `/orders`
- **Headers:** Authorization required

#### Get Order by ID
- **GET** `/orders/:id`
- **Headers:** Authorization required

#### Create Order
- **POST** `/orders`
- **Body:**
```json
{
  "items": [
    {
      "productId": 1,
      "variantId": 1,
      "quantity": 2,
      "price": 29.99
    }
  ],
  "shippingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  },
  "couponCode": "SAVE20"
}
```

#### Update Order Status (Admin)
- **PUT** `/orders/:id/status`
- **Body:**
```json
{
  "status": "shipped"
}
```

## Wishlist

#### Get Wishlist
- **GET** `/wishlist`
- **Headers:** Authorization required

#### Add to Wishlist
- **POST** `/wishlist/items`
- **Body:**
```json
{
  "productId": 1
}
```

#### Remove from Wishlist
- **DELETE** `/wishlist/items/:id`
- **Headers:** Authorization required

## Users

#### Get User Profile
- **GET** `/users/me`
- **Headers:** Authorization required

#### Update User Profile
- **PUT** `/users/me`
- **Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890"
}
```

#### Get All Users (Admin)
- **GET** `/users`

#### Get User by ID (Admin)
- **GET** `/users/:id`

#### Update User (Admin)
- **PUT** `/users/:id`

#### Delete User (Admin)
- **DELETE** `/users/:id`

## Admin

#### Get Dashboard Stats
- **GET** `/admin/stats`
- **Headers:** Authorization required (Admin only)

#### Get Recent Orders
- **GET** `/admin/orders`
- **Query Params:**
  - `page` (number)
  - `limit` (number)
  - `status` (string)

## Error Responses

All errors follow this format:
```json
{
  "error": "Error message",
  "statusCode": 400
}
```

Common status codes:
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error
