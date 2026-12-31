# Automated Static Website Hosting & CI/CD Pipeline

A personal portfolio website hosted on **Amazon S3**, with an automated deployment pipeline using **GitHub Actions** and secure AWS authentication through **IAM OIDC**.

## Live Demo

[View Live Portfolio](http://eshan-aws-static-site-2026.s3-website.ap-south-1.amazonaws.com/)

## Project Overview

This project demonstrates how a static website can be hosted on AWS and automatically updated whenever changes are pushed to GitHub.

Instead of manually uploading files to S3, I configured GitHub Actions to handle deployment automatically.

## Architecture

![AWS Project Architecture](architecture.jpeg)

## Technologies Used

- **Amazon S3** – Static website hosting.
- **AWS IAM** – Role-based access control.
- **AWS OIDC** – Secure authentication between GitHub Actions and AWS.
- **GitHub Actions** – Automated CI/CD workflow.
- **Git & GitHub** – Version control and source code management.
- **HTML, CSS & JavaScript** – Website development.

## How It Works

1. Website files are maintained in the GitHub repository.
2. A push to the `main` branch triggers GitHub Actions.
3. GitHub Actions requests an OIDC identity token.
4. AWS verifies the identity through its IAM OIDC provider and role trust policy.
5. AWS STS provides temporary credentials.
6. GitHub Actions uses those credentials to synchronize website files with the S3 bucket.
7. The updated website becomes available through the S3 website endpoint.

## Security Implementation

- Configured GitHub as an OIDC identity provider in AWS IAM.
- Created a dedicated IAM role for GitHub Actions.
- Restricted role assumption through repository-specific trust policy conditions.
- Used temporary credentials instead of storing long-term AWS access keys in GitHub.
- Granted the role the permissions required for S3 deployment.

## Repository Structure

```text
aws-static-site/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── website/
│   ├── assets/
│   │   └── docs/
│   ├── css/
│   ├── js/
│   └── index.html
├── architecture.jpeg
└── README.md
```

## Future Improvements

- Amazon CloudFront integration for HTTPS delivery.
- CDN-based caching and improved content delivery.

**Note:** CloudFront is planned but not yet implemented because AWS account verification is pending.

## Author

**Eshan Gupta**

B.Tech Student | Cloud & DevOps Enthusiast

- [LinkedIn](https://www.linkedin.com/in/eshan-gupta-61a57740b)
- [GitHub](https://github.com/eshangupta2k8)
