# This Project Set is a Foundation to build a Project with Nodejs in a Serverless Architecture using AWS environment

Foundation Backend - Node.js Serverless

This project provides a solid foundation for building serverless backend applications on AWS using Node.js and TypeScript.

The main goal is to offer a clean starting point that developers can easily extend by adding new Lambda functions without having to rebuild common infrastructure or authentication mechanisms.

Architecture

Authentication is handled by Amazon Cognito, while application-specific user information is managed independently in a dedicated Users table. This separation of responsibilities allows the identity provider to focus on authentication and authorization, while the application remains free to store business-related user data without coupling it to Cognito.

This approach provides several advantages:

* Separation of authentication and business data.
* Easier evolution of the application domain.
* Reduced dependency on Cognito-specific user attributes.
* A scalable foundation for microservices and serverless applications.

Features

* AWS Lambda
* Amazon Cognito authentication
* Independent application user management
* TypeScript
* Serverless Framework
* Modular project structure
* Easy extensibility for new Lambda functions

Purpose

Instead of starting every new serverless project from scratch, this repository provides a reusable foundation containing the essential building blocks required by most backend applications.

Developers can focus on implementing business features while relying on an organized architecture, authentication flow, and reusable infrastructure.

The project is intended to serve as a starting point for building scalable serverless applications following clean architecture and best practices.

# Steps to Build the Project
    1. Build infra Service - Cognito and Rest API Resources
        `make build_infra_services stage=dev`
    2.
       Build Services
        `make lambdas_deploy_all stage=dev`     

# Steps to Run the Project using a dynamodb locally
    1. Install all plugins
        `make prebuild_nodejs`
    2. Open a new terminal and run a dynamodb locally (It's possible to use a Docker)
        `sls dynamodb start`
        `aws dynamodb list-tables --endpoint-url http://localhost:8000`
        `aws dynamodb scan --table-name user-local --endpoint-url http://localhost:8000`
    3. Create a database using the service that you want to Run
        `npm run start:db:users`
    4. Start the service
        `npm run start:users`

# References
https://www.npmjs.com/package/serverless-dynamodb
https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBLocal.DownloadingAndRunning.htmlx
https://www.serverless.com/framework/