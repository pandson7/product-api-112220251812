# Product API - AWS Architecture Diagrams

This directory contains AWS architecture diagrams generated for the Product API project based on the technical design specification.

## Generated Diagrams

### 1. Product API Architecture (`product-api-architecture.png`)
- **Purpose**: High-level system architecture overview
- **Components**: 
  - Client/User interface
  - API Gateway (REST API)
  - Lambda Functions (getProducts, getProductById)
  - DynamoDB Products Table
  - IAM Role for Lambda execution
- **Shows**: Core component relationships and data flow

### 2. Product API Request Flow (`product-api-sequence.png`)
- **Purpose**: Sequence diagram showing API request processing
- **Flow**:
  1. Client sends GET request to API Gateway
  2. API Gateway invokes appropriate Lambda function
  3. Lambda queries DynamoDB table
  4. DynamoDB returns data to Lambda
  5. Lambda formats response
  6. API Gateway returns JSON response to client
- **Shows**: Step-by-step request processing flow

### 3. Product API Deployment Architecture (`product-api-deployment.png`)
- **Purpose**: Detailed deployment architecture with all AWS services
- **Components**:
  - **Internet Layer**: Client access through internet
  - **API Layer**: API Gateway with CORS enabled
  - **Compute Layer**: Node.js 18.x Lambda functions
  - **Database Layer**: DynamoDB table with product items
  - **Security Layer**: IAM roles and policies
  - **Monitoring Layer**: CloudWatch logs integration
- **Shows**: Complete infrastructure setup with security and monitoring

## Architecture Highlights

### Serverless Design
- **API Gateway**: Managed REST API with automatic scaling
- **Lambda Functions**: Event-driven compute with Node.js 18.x runtime
- **DynamoDB**: NoSQL database with on-demand billing

### Security Features
- **IAM Roles**: Least privilege access for Lambda functions
- **CORS**: Cross-origin resource sharing enabled
- **Environment Variables**: Secure configuration management

### Monitoring & Observability
- **CloudWatch Logs**: Centralized logging for all components
- **API Gateway Metrics**: Built-in request/response monitoring
- **Lambda Metrics**: Function execution and performance tracking

### API Endpoints
- `GET /products` - Retrieve all products with optional filtering (category, brand)
- `GET /products/{id}` - Retrieve specific product by ID

### Data Model
- Flexible JSON schema supporting product attributes
- Primary key: `product_id` (String)
- Required fields: `name`, `category`, `brand`
- Optional custom attributes for extensibility

## Technical Specifications
- **Runtime**: Node.js 18.x
- **Database**: DynamoDB with on-demand capacity
- **API Type**: REST API with JSON responses
- **Deployment**: AWS CDK (TypeScript)
- **Region**: Default AWS region configuration

## File Locations
All diagrams are saved as PNG files in this directory:
- `/home/pandson/echo-architect-artifacts/product-api-112220251812/generated-diagrams/generated-diagrams/`

Generated on: Saturday, November 22, 2025 at 6:15 PM EST
