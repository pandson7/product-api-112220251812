# Product API Documentation

## Overview
The Product API provides RESTful endpoints for accessing product specifications stored in DynamoDB. The API supports flexible JSON schema for product data and includes filtering capabilities.

## Base URL
```
https://g133zsx5d1.execute-api.us-east-1.amazonaws.com/prod/
```

## Endpoints

### 1. Get All Products
**GET** `/products`

Retrieves all products with optional filtering by category and brand.

#### Query Parameters
- `category` (optional): Filter products by category
- `brand` (optional): Filter products by brand

#### Example Requests
```bash
# Get all products
curl https://g133zsx5d1.execute-api.us-east-1.amazonaws.com/prod/products

# Filter by category
curl "https://g133zsx5d1.execute-api.us-east-1.amazonaws.com/prod/products?category=Electronics"

# Filter by brand
curl "https://g133zsx5d1.execute-api.us-east-1.amazonaws.com/prod/products?brand=Apple"

# Filter by both category and brand
curl "https://g133zsx5d1.execute-api.us-east-1.amazonaws.com/prod/products?category=Electronics&brand=Apple"
```

#### Response Format
```json
{
  "products": [
    {
      "product_id": "PROD001",
      "name": "iPhone 15 Pro",
      "category": "Electronics",
      "brand": "Apple",
      "price": 999.99,
      "description": "Latest iPhone with advanced camera system",
      "specifications": {
        "weight": "187g",
        "dimensions": "146.6 x 70.6 x 8.25 mm",
        "color": "Space Black",
        "storage": "128GB"
      },
      "availability": true,
      "created_at": "2025-11-22T23:18:39.336Z",
      "updated_at": "2025-11-22T23:18:39.336Z"
    }
  ],
  "count": 1
}
```

### 2. Get Product by ID
**GET** `/products/{id}`

Retrieves a specific product by its ID.

#### Path Parameters
- `id` (required): Product ID

#### Example Request
```bash
curl https://g133zsx5d1.execute-api.us-east-1.amazonaws.com/prod/products/PROD001
```

#### Response Format
```json
{
  "product_id": "PROD001",
  "name": "iPhone 15 Pro",
  "category": "Electronics",
  "brand": "Apple",
  "price": 999.99,
  "description": "Latest iPhone with advanced camera system",
  "specifications": {
    "weight": "187g",
    "dimensions": "146.6 x 70.6 x 8.25 mm",
    "color": "Space Black",
    "storage": "128GB"
  },
  "availability": true,
  "created_at": "2025-11-22T23:18:39.336Z",
  "updated_at": "2025-11-22T23:18:39.336Z"
}
```

### 3. Seed Sample Data (Development Only)
**POST** `/seed`

Populates the database with sample product data for testing purposes.

#### Example Request
```bash
curl -X POST https://g133zsx5d1.execute-api.us-east-1.amazonaws.com/prod/seed
```

#### Response Format
```json
{
  "message": "Sample data seeded successfully",
  "count": 10
}
```

## HTTP Status Codes

- `200 OK`: Request successful
- `400 Bad Request`: Invalid request parameters
- `404 Not Found`: Product not found
- `500 Internal Server Error`: Server error

## Error Response Format
```json
{
  "error": "Error Type",
  "message": "Detailed error message"
}
```

## Sample Products
The API includes 10 sample products across different categories:

### Electronics
- iPhone 15 Pro (Apple)
- MacBook Air M2 (Apple)
- Galaxy S24 Ultra (Samsung)
- Wireless Headphones (Sony)
- Gaming Mouse (Logitech)

### Clothing
- Classic Cotton T-Shirt (Nike)
- Running Shoes (Adidas)

### Furniture
- Office Chair (Herman Miller)

### Appliances
- Coffee Maker (Breville)

### Books
- The Great Gatsby (Scribner)

## CORS Support
The API includes CORS headers to support cross-origin requests from web applications.

## Rate Limiting
API Gateway provides built-in throttling and rate limiting capabilities.
