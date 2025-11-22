# Product API Project

A serverless AWS solution for exposing product specifications through a RESTful API. Built with AWS CDK, API Gateway, Lambda, and DynamoDB.

## Architecture

- **API Gateway**: REST API endpoints with CORS support
- **AWS Lambda**: Serverless functions for business logic
- **DynamoDB**: NoSQL database for flexible product data storage
- **IAM**: Secure role-based access control

## Features

- ✅ RESTful API for product data access
- ✅ Flexible JSON schema for product specifications
- ✅ Filtering by category and brand
- ✅ Pre-populated sample data (10 products)
- ✅ Proper error handling and HTTP status codes
- ✅ CORS support for web applications
- ✅ Auto-scaling DynamoDB configuration

## Quick Start

### Prerequisites
- AWS CLI configured
- Node.js 18+ installed
- AWS CDK installed

### Deployment
```bash
# Install dependencies
npm install

# Deploy the stack
npx cdk deploy --require-approval never

# Seed sample data
curl -X POST <API_URL>/seed
```

### API Usage
```bash
# Get all products
curl <API_URL>/products

# Get product by ID
curl <API_URL>/products/PROD001

# Filter by category
curl "<API_URL>/products?category=Electronics"

# Filter by brand
curl "<API_URL>/products?brand=Apple"
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | Get all products with optional filtering |
| GET | `/products/{id}` | Get specific product by ID |
| POST | `/seed` | Populate sample data (development) |

## Project Structure

```
├── bin/                    # CDK app entry point
├── lib/                    # CDK stack definition
├── lambda/                 # Lambda function code
├── specs/                  # Requirements and design docs
├── API_DOCUMENTATION.md    # Detailed API documentation
├── package.json           # Node.js dependencies
├── cdk.json              # CDK configuration
└── tsconfig.json         # TypeScript configuration
```

## Sample Data

The API includes 10 diverse products:
- 5 Electronics (Apple, Samsung, Sony, Logitech)
- 2 Clothing items (Nike, Adidas)
- 1 Furniture (Herman Miller)
- 1 Appliance (Breville)
- 1 Book (Scribner)

## Cleanup

To remove all AWS resources:
```bash
npx cdk destroy
```

## Development

### Local Testing
Lambda functions can be tested locally using the AWS SAM CLI or by invoking them directly through the AWS CLI.

### Monitoring
- CloudWatch Logs for Lambda function execution
- API Gateway metrics and logging
- DynamoDB metrics and alarms

## Security

- IAM roles with minimal required permissions
- API Gateway throttling and rate limiting
- No hardcoded credentials or sensitive data

## Cost Optimization

- DynamoDB provisioned capacity with auto-scaling
- Lambda functions with appropriate timeout settings
- API Gateway caching (can be enabled for production)
