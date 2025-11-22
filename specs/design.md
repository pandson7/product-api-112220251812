# Technical Design Document

## Architecture Overview

The Product API is a serverless application built on AWS using API Gateway, Lambda functions, and DynamoDB. The system provides RESTful endpoints for product data access with flexible JSON schema support.

## System Components

### 1. API Gateway
- **Purpose**: HTTP API endpoint management and routing
- **Configuration**: REST API with CORS enabled
- **Endpoints**:
  - `GET /products` - Retrieve all products with optional filtering
  - `GET /products/{id}` - Retrieve specific product by ID

### 2. AWS Lambda Functions
- **Runtime**: Node.js 18.x
- **Functions**:
  - `getProducts` - Handles product retrieval operations
  - `getProductById` - Handles single product retrieval
- **Environment Variables**:
  - `PRODUCTS_TABLE_NAME` - DynamoDB table name

### 3. DynamoDB Table
- **Table Name**: `Products`
- **Primary Key**: `product_id` (String)
- **Attributes**: Flexible JSON schema supporting:
  - `product_id` (String, Required)
  - `name` (String, Required)
  - `category` (String, Required)
  - `brand` (String, Required)
  - Additional custom attributes (JSON)

### 4. IAM Roles and Policies
- Lambda execution role with DynamoDB read permissions
- Minimal privilege access following AWS security best practices

## Data Model

### Product Schema
```json
{
  "product_id": "string",
  "name": "string",
  "category": "string",
  "brand": "string",
  "price": "number",
  "description": "string",
  "specifications": {
    "weight": "string",
    "dimensions": "string",
    "color": "string"
  },
  "availability": "boolean",
  "created_at": "string",
  "updated_at": "string"
}
```

## API Endpoints Design

### GET /products
- **Purpose**: Retrieve all products with optional filtering
- **Query Parameters**:
  - `category` (optional) - Filter by product category
  - `brand` (optional) - Filter by product brand
- **Response**: Array of product objects
- **Status Codes**: 200 (success), 400 (bad request), 500 (server error)

### GET /products/{id}
- **Purpose**: Retrieve specific product by ID
- **Path Parameters**:
  - `id` (required) - Product ID
- **Response**: Single product object
- **Status Codes**: 200 (success), 404 (not found), 500 (server error)

## Sequence Diagrams

### Product Retrieval Flow
```
Client -> API Gateway -> Lambda -> DynamoDB -> Lambda -> API Gateway -> Client
```

1. Client sends GET request to API Gateway
2. API Gateway routes request to appropriate Lambda function
3. Lambda function queries DynamoDB table
4. DynamoDB returns product data
5. Lambda processes and formats response
6. API Gateway returns JSON response to client

## Implementation Considerations

### Performance
- DynamoDB on-demand billing for cost optimization
- Lambda cold start mitigation through proper function sizing
- Efficient query patterns using primary key access

### Security
- API Gateway throttling and rate limiting
- Lambda function environment variable encryption
- IAM roles with least privilege access

### Error Handling
- Standardized error response format
- Proper HTTP status code usage
- Comprehensive logging for debugging

### Scalability
- Serverless architecture for automatic scaling
- DynamoDB auto-scaling capabilities
- API Gateway built-in load balancing

## Sample Data Structure

The system will be pre-populated with diverse product data including:
- Electronics (smartphones, laptops, tablets)
- Clothing (shirts, pants, shoes)
- Home & Garden (furniture, appliances, tools)
- Books (fiction, non-fiction, technical)

Each product will include realistic attributes and specifications to demonstrate the flexible schema capabilities.

## Deployment Architecture

- **Infrastructure as Code**: AWS CDK (TypeScript)
- **Deployment**: Single CDK stack deployment
- **Environment**: Development/testing environment
- **Region**: Default AWS region configuration
