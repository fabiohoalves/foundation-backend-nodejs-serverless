import DynamoDbBaseService from '../dynamodb-base-service';
import { UserModel } from '../model/user-model';

export default class UserService extends DynamoDbBaseService {

    public constructor() {
      super();
      this.objectType = UserModel;
    }
  
    public save(user: UserModel): Promise<any> {
      return this.saveData(user);
    }
}