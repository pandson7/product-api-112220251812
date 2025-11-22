# Product API Solution - AWS Pricing Analysis

## Executive Summary

This document provides a comprehensive cost analysis for the Product API solution, a serverless application built on AWS using API Gateway, Lambda functions, and DynamoDB. The analysis includes multiple usage scenarios and cost optimization recommendations.

## Architecture Overview

The Product API solution consists of:
- **API Gateway**: REST API endpoints for product data access
- **AWS Lambda**: Two Node.js 18.x functions (getProducts, getProductById)
- **DynamoDB**: On-demand table for product storage
- **IAM**: Roles and policies for secure access

## Pricing Components Analysis

### 1. AWS Lambda Pricing (US East 1)

**Request Pricing:**
- $0.0000002 per request
- First 1 million requests per month are free

**Compute Pricing (GB-Second):**
- Tier 1 (0-6B GB-seconds): $0.0000166667 per GB-second
- Tier 2 (6B-15B GB-seconds): $0.0000150000 per GB-second  
- Tier 3 (15B+ GB-seconds): $0.0000133334 per GB-second
- First 400,000 GB-seconds per month are free

### 2. API Gateway Pricing (US East 1)

**REST API Request Pricing:**
- First 333 million requests/month: $3.50 per million requests
- Next 667 million requests/month: $2.80 per million requests
- Next 19 billion requests/month: $2.38 per million requests
- Over 20 billion requests/month: $1.51 per million requests

### 3. DynamoDB Pricing (US East 1)

**On-Demand Throughput:**
- Read Request Units: $0.125 per million RRUs
- Write Request Units: $0.625 per million WRUs

**Storage:**
- First 25 GB per month: Free
- Beyond 25 GB: $0.25 per GB-month

## Usage Scenarios & Cost Estimates

### Scenario 1: Low Usage (Development/Testing)
**Monthly Usage:**
- API Requests: 10,000
- Lambda Invocations: 10,000 (2 functions × 5,000 each)
- Lambda Memory: 512 MB, Average duration: 200ms
- DynamoDB: 8,000 reads, 2,000 writes
- Storage: 5 GB

**Cost Breakdown:**
- **API Gateway**: 10,000 requests × $0.0000035 = $0.035
- **Lambda Requests**: Free (within 1M free tier)
- **Lambda Compute**: Free (within 400K GB-second free tier)
- **DynamoDB Reads**: 8,000 × $0.000000125 = $0.001
- **DynamoDB Writes**: 2,000 × $0.000000625 = $0.00125
- **DynamoDB Storage**: Free (within 25 GB free tier)

**Total Monthly Cost: $0.037**

### Scenario 2: Medium Usage (Production - Moderate Traffic)
**Monthly Usage:**
- API Requests: 500,000
- Lambda Invocations: 500,000 (2 functions × 250,000 each)
- Lambda Memory: 512 MB, Average duration: 200ms
- DynamoDB: 400,000 reads, 100,000 writes
- Storage: 50 GB

**Cost Breakdown:**
- **API Gateway**: 500,000 × $0.0000035 = $1.75
- **Lambda Requests**: Free (within 1M free tier)
- **Lambda Compute**: 
  - GB-seconds: 500,000 × 0.5 GB × 0.2s = 50,000 GB-seconds
  - Cost: Free (within 400K GB-second free tier)
- **DynamoDB Reads**: 400,000 × $0.000000125 = $0.05
- **DynamoDB Writes**: 100,000 × $0.000000625 = $0.0625
- **DynamoDB Storage**: (50-25) GB × $0.25 = $6.25

**Total Monthly Cost: $8.11**

### Scenario 3: High Usage (Production - High Traffic)
**Monthly Usage:**
- API Requests: 5,000,000
- Lambda Invocations: 5,000,000 (2 functions × 2,500,000 each)
- Lambda Memory: 512 MB, Average duration: 200ms
- DynamoDB: 4,000,000 reads, 1,000,000 writes
- Storage: 200 GB

**Cost Breakdown:**
- **API Gateway**: 5,000,000 × $0.0000035 = $17.50
- **Lambda Requests**: (5,000,000 - 1,000,000) × $0.0000002 = $0.80
- **Lambda Compute**: 
  - GB-seconds: 5,000,000 × 0.5 GB × 0.2s = 500,000 GB-seconds
  - Billable: 500,000 - 400,000 = 100,000 GB-seconds
  - Cost: 100,000 × $0.0000166667 = $1.67
- **DynamoDB Reads**: 4,000,000 × $0.000000125 = $0.50
- **DynamoDB Writes**: 1,000,000 × $0.000000625 = $0.625
- **DynamoDB Storage**: (200-25) GB × $0.25 = $43.75

**Total Monthly Cost: $64.85**

### Scenario 4: Enterprise Usage (Production - Very High Traffic)
**Monthly Usage:**
- API Requests: 50,000,000
- Lambda Invocations: 50,000,000 (2 functions × 25,000,000 each)
- Lambda Memory: 512 MB, Average duration: 200ms
- DynamoDB: 40,000,000 reads, 10,000,000 writes
- Storage: 1,000 GB

**Cost Breakdown:**
- **API Gateway**: 50,000,000 × $0.0000035 = $175.00
- **Lambda Requests**: (50,000,000 - 1,000,000) × $0.0000002 = $9.80
- **Lambda Compute**: 
  - GB-seconds: 50,000,000 × 0.5 GB × 0.2s = 5,000,000 GB-seconds
  - Billable: 5,000,000 - 400,000 = 4,600,000 GB-seconds
  - Cost: 4,600,000 × $0.0000166667 = $76.67
- **DynamoDB Reads**: 40,000,000 × $0.000000125 = $5.00
- **DynamoDB Writes**: 10,000,000 × $0.000000625 = $6.25
- **DynamoDB Storage**: (1,000-25) GB × $0.25 = $243.75

**Total Monthly Cost: $516.47**

## Cost Summary Table

| Scenario | API Requests | Monthly Cost | Cost per 1K Requests |
|----------|-------------|--------------|---------------------|
| Low Usage | 10,000 | $0.037 | $0.0037 |
| Medium Usage | 500,000 | $8.11 | $0.016 |
| High Usage | 5,000,000 | $64.85 | $0.013 |
| Enterprise | 50,000,000 | $516.47 | $0.010 |

## Cost Optimization Recommendations

### Immediate Optimizations
1. **Lambda Memory Optimization**: Monitor actual memory usage and adjust from 512MB if lower usage is observed
2. **DynamoDB Query Optimization**: Implement efficient query patterns to minimize RCU/WCU consumption
3. **API Gateway Caching**: Enable caching for frequently accessed endpoints to reduce Lambda invocations
4. **Response Compression**: Enable gzip compression to reduce data transfer costs

### Long-term Optimizations
1. **Reserved Capacity**: For predictable workloads, consider DynamoDB reserved capacity for 20-40% savings
2. **Lambda Provisioned Concurrency**: For consistent performance requirements, evaluate provisioned concurrency
3. **Multi-Region Considerations**: Evaluate data transfer costs if expanding to multiple regions
4. **Monitoring and Alerting**: Implement CloudWatch alarms for cost anomaly detection

### Architecture Alternatives for Cost Reduction
1. **HTTP API vs REST API**: Consider API Gateway HTTP API for 70% cost reduction on API calls
2. **Lambda ARM Architecture**: Evaluate ARM-based Lambda for 20% cost reduction on compute
3. **DynamoDB Single-Table Design**: Optimize data model to reduce storage and throughput costs

## Free Tier Benefits

The AWS Free Tier provides significant cost savings for development and low-traffic scenarios:
- **Lambda**: 1M requests + 400K GB-seconds per month
- **DynamoDB**: 25 GB storage + 25 RCU/WCU per month
- **API Gateway**: No free tier for REST API

## Assumptions

1. **Region**: US East (N. Virginia) pricing used throughout
2. **Lambda Configuration**: 512 MB memory, 200ms average execution time
3. **DynamoDB**: On-demand billing mode, standard table class
4. **API Gateway**: REST API without caching enabled
5. **Data Transfer**: Minimal cross-region or internet data transfer costs
6. **Backup**: No additional backup costs included beyond standard storage

## Exclusions

1. **Data Transfer Costs**: Cross-region and internet egress charges
2. **CloudWatch Logs**: Log storage and analysis costs
3. **Development Tools**: CDK, testing, and deployment tool costs
4. **Support Plans**: AWS support subscription costs
5. **Third-party Integrations**: External service integration costs
6. **Compliance**: Additional security or compliance tool costs

## Monitoring and Cost Control

### Recommended CloudWatch Metrics
- Lambda duration and memory utilization
- DynamoDB consumed read/write capacity
- API Gateway request count and latency
- Overall monthly spend by service

### Cost Alerts
- Set up billing alerts at 50%, 80%, and 100% of monthly budget
- Monitor unusual spikes in DynamoDB consumption
- Track Lambda cold start frequency and duration

## Conclusion

The Product API solution demonstrates excellent cost efficiency, particularly for low to medium usage scenarios. The serverless architecture provides automatic scaling while maintaining predictable costs. For enterprise-level usage, the cost per request decreases significantly due to economies of scale and tiered pricing benefits.

The solution is well-suited for:
- **Startups**: Minimal costs during development and early growth
- **Medium Businesses**: Predictable scaling costs as traffic increases
- **Enterprise**: Cost-effective at scale with optimization opportunities

Regular monitoring and optimization can further reduce costs by 20-40% through proper resource sizing and architectural improvements.
