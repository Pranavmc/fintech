# AWS Deployment Outline

## Recommended Topology

- `client`: S3 + CloudFront or ECS behind ALB
- `server`: ECS Fargate service in private subnets
- `ml-service`: ECS Fargate service in private subnets
- `mongo`: Amazon DocumentDB or MongoDB Atlas
- `receipts`: S3 bucket with KMS encryption
- `secrets`: AWS Secrets Manager or SSM Parameter Store

