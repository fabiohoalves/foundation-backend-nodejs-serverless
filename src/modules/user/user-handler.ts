import { Handler, Context, Callback } from 'aws-lambda';
import UserFunction from './user-function';

const userFunctionHandler: UserFunction = new UserFunction();

const UserAddHandler: Handler = (
    event: any,
    context: Context,
    callback: Callback
  ) => userFunctionHandler.add({ event, context, callback });

export {
    UserAddHandler,
}  