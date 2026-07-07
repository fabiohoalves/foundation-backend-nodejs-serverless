import {
    attribute,
    hashKey,
    table,
  } from '@aws/dynamodb-data-mapper-annotations';
  import config from '../../../config';
  
  @table(
    `${config.appSettings.app.user.modulePrefix}-${config.appSettings.app.stage}`
  )
  export class UserModel {
    @hashKey()
    id: string;
  
    @attribute()
    firstName: string;
  
    @attribute()
    lastName: string;
  
    @attribute()
    email: string;
  
    @attribute()
    creationDate?: Date | string;
    
  }
  