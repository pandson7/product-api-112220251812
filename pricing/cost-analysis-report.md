# Product API Solution Cost Analysis Estimate Report

## Service Overview

Product API Solution is a fully managed, serverless service that allows you to This project uses multiple AWS services.. This service follows a pay-as-you-go pricing model, making it cost-effective for various workloads.

## Pricing Model

This cost analysis estimate is based on the following pricing model:
- **ON DEMAND** pricing (pay-as-you-go) unless otherwise specified
- Standard service configurations without reserved capacity or savings plans
- No caching or optimization techniques applied

## Assumptions

- US East (N. Virginia) region pricing
- Lambda functions with 512 MB memory and 200ms average execution time
- DynamoDB on-demand billing mode
- REST API Gateway without caching
- Standard read/write patterns with 80% reads, 20% writes

## Limitations and Exclusions

- Data transfer costs between regions
- CloudWatch logs storage and analysis
- Development and deployment tool costs
- AWS support plan costs
- Third-party service integration costs

## Cost Breakdown

### Unit Pricing Details

| Service | Resource Type | Unit | Price | Free Tier |
|---------|--------------|------|-------|------------|
| AWS Lambda | Requests | request | $0.0000002 | 1M requests + 400K GB-seconds per month free |
| AWS Lambda | Compute Tier1 | GB-second (0-6B) | $0.0000166667 | 1M requests + 400K GB-seconds per month free |
| AWS Lambda | Compute Tier2 | GB-second (6B-15B) | $0.0000150000 | 1M requests + 400K GB-seconds per month free |
| AWS Lambda | Compute Tier3 | GB-second (15B+) | $0.0000133334 | 1M requests + 400K GB-seconds per month free |
| Amazon API Gateway | Tier1 | million requests (first 333M) | $3.50 | No free tier for REST API |
| Amazon API Gateway | Tier2 | million requests (next 667M) | $2.80 | No free tier for REST API |
| Amazon API Gateway | Tier3 | million requests (next 19B) | $2.38 | No free tier for REST API |
| Amazon API Gateway | Tier4 | million requests (over 20B) | $1.51 | No free tier for REST API |
| Amazon DynamoDB | Read Requests | million RRUs | $0.125 | 25 GB storage + 25 RCU/WCU per month free |
| Amazon DynamoDB | Write Requests | million WRUs | $0.625 | 25 GB storage + 25 RCU/WCU per month free |
| Amazon DynamoDB | Storage | GB-month (after 25 GB free) | $0.25 | 25 GB storage + 25 RCU/WCU per month free |

### Cost Calculation

| Service | Usage | Calculation | Monthly Cost |
|---------|-------|-------------|-------------|
| AWS Lambda | Processing API requests with 2 functions (getProducts, getProductById) (Low Scenario: 10,000 requests, 5,000 GB-seconds, Medium Scenario: 500,000 requests, 50,000 GB-seconds, High Scenario: 5,000,000 requests, 500,000 GB-seconds, Enterprise Scenario: 50,000,000 requests, 5,000,000 GB-seconds) | Request cost + Compute cost (after free tier deduction) | Varies by scenario: $0.00 (low) to $86.47 (enterprise) |
| Amazon API Gateway | REST API endpoints for product data access (Low Scenario: 10,000 requests, Medium Scenario: 500,000 requests, High Scenario: 5,000,000 requests, Enterprise Scenario: 50,000,000 requests) | $0.0000035 × requests for scenarios within tier 1 | Varies by scenario: $0.035 (low) to $175.00 (enterprise) |
| Amazon DynamoDB | On-demand table for product storage with read/write operations (Low Scenario: 8,000 reads, 2,000 writes, 5 GB storage, Medium Scenario: 400,000 reads, 100,000 writes, 50 GB storage, High Scenario: 4,000,000 reads, 1,000,000 writes, 200 GB storage, Enterprise Scenario: 40,000,000 reads, 10,000,000 writes, 1,000 GB storage) | RRU cost + WRU cost + Storage cost (after free tier deduction) | Varies by scenario: $0.00 (low) to $255.00 (enterprise) |
| **Total** | **All services** | **Sum of all calculations** | **$0.04/month** |

### Free Tier

Free tier information by service:
- **AWS Lambda**: 1M requests + 400K GB-seconds per month free
- **Amazon API Gateway**: No free tier for REST API
- **Amazon DynamoDB**: 25 GB storage + 25 RCU/WCU per month free

## Cost Scaling with Usage

The following table illustrates how cost estimates scale with different usage levels:

| Service | Low Usage | Medium Usage | High Usage |
|---------|-----------|--------------|------------|
| AWS Lambda | Varies | Varies | Varies |
| Amazon API Gateway | $0/month | $0/month | $0/month |
| Amazon DynamoDB | Varies | Varies | Varies |

### Key Cost Factors

- **AWS Lambda**: Processing API requests with 2 functions (getProducts, getProductById)
- **Amazon API Gateway**: REST API endpoints for product data access
- **Amazon DynamoDB**: On-demand table for product storage with read/write operations

## Projected Costs Over Time

The following projections show estimated monthly costs over a 12-month period based on different growth patterns:

Base monthly cost calculation:

| Service | Monthly Cost |
|---------|-------------|
| Amazon API Gateway | $0.04 |
| **Total Monthly Cost** | **$0** |

| Growth Pattern | Month 1 | Month 3 | Month 6 | Month 12 |
|---------------|---------|---------|---------|----------|
| Steady | $0/mo | $0/mo | $0/mo | $0/mo |
| Moderate | $0/mo | $0/mo | $0/mo | $0/mo |
| Rapid | $0/mo | $0/mo | $0/mo | $0/mo |

* Steady: No monthly growth (1.0x)
* Moderate: 5% monthly growth (1.05x)
* Rapid: 10% monthly growth (1.1x)

## Detailed Cost Analysis

### Pricing Model

ON DEMAND


### Exclusions

- Data transfer costs between regions
- CloudWatch logs storage and analysis
- Development and deployment tool costs
- AWS support plan costs
- Third-party service integration costs

### Recommendations

#### Immediate Actions

- Monitor Lambda memory utilization and optimize from 512MB if lower usage observed
- Implement efficient DynamoDB query patterns to minimize RCU/WCU consumption
- Enable API Gateway caching for frequently accessed endpoints
- Consider HTTP API instead of REST API for 70% cost reduction on API calls
#### Best Practices

- Set up CloudWatch billing alerts at 50%, 80%, and 100% of monthly budget
- Monitor DynamoDB consumed capacity and optimize query patterns
- Evaluate Lambda ARM architecture for 20% compute cost reduction
- Consider DynamoDB reserved capacity for predictable workloads (20-40% savings)



## Cost Optimization Recommendations

### Immediate Actions

- Monitor Lambda memory utilization and optimize from 512MB if lower usage observed
- Implement efficient DynamoDB query patterns to minimize RCU/WCU consumption
- Enable API Gateway caching for frequently accessed endpoints

### Best Practices

- Set up CloudWatch billing alerts at 50%, 80%, and 100% of monthly budget
- Monitor DynamoDB consumed capacity and optimize query patterns
- Evaluate Lambda ARM architecture for 20% compute cost reduction

## Conclusion

By following the recommendations in this report, you can optimize your Product API Solution costs while maintaining performance and reliability. Regular monitoring and adjustment of your usage patterns will help ensure cost efficiency as your workload evolves.
