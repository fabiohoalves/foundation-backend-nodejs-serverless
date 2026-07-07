aws=~/.local/bin/aws

# Serverless Deployment

export region=us-east-1
export SLS_DEBUG=*

build_infra_services:
	cd ./ && \
		sls --config "serverless.infra.yml" deploy --stage $(stage) --region $(region) --verbose

prebuild_nodejs:
	cd ./ && \
		npm install && \
		sls --version && \
		sls plugin install --name serverless-plugin-typescript && \
		sls plugin install --name serverless-plugin-include-dependencies && \
		sls plugin install --name serverless-plugin-common-excludes && \
		sls plugin install --name serverless-iam-roles-per-function && \
		sls plugin install --name serverless-openapi-documentation && \
		sls plugin install --name serverless-dynamodb && \
		sls plugin install --name serverless-offline

lambdas_deploy_nodejs:
	cd ./ && \
		rm -rf .build/node_modules
	cd ./ && \
	    npm install && \
	    sls --version && \
		sls --config "serverless.$(module).yml" deploy --stage $(stage) --region $(region)

lambdas_deploy_all:
	make lambdas_deploy_nodejs module=user
