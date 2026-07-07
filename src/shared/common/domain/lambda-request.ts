import {Callback, Context} from "aws-lambda";

export interface ILambdaRequest {
    event: any;
    context: Context;
    callback: Callback
}
