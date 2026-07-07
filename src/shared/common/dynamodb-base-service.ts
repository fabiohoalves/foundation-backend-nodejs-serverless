import {DynamoDB} from 'aws-sdk';
import {DataMapper} from '@aws/dynamodb-data-mapper';
import config from '../../config';

export default class DynamoDbBaseService {
    protected readonly mapper: DataMapper;
    protected readonly db: any;
    protected objectType: any = null;
    protected readonly region = config.appSettings.app.region;
    
    constructor() {
        const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
        const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
        const stage = process.env.STAGE || 'local';
        const dynamoOptions =
            stage == 'local'
                ? {
                    region: 'localhost',
                    endpoint: `http://localhost:8000`,
                    accessKeyId,
                    secretAccessKey,
                    convertEmptyValues: true,
                }
                : {region: this.region};

        this.db = new DynamoDB(dynamoOptions);

        this.mapper = new DataMapper({
            client: this.db,
        });
    }

    protected async saveData(data: any): Promise<any> {
        const toSave = Object.assign(new this.objectType(), data);
        return this.mapper.put(toSave);
    }
}