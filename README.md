# This Project Set is a Foundation to build a Project with Nodejs in a Serverless Architecture using AWS environment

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