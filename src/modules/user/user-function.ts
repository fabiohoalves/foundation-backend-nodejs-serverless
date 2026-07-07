
import { HttpResponse } from '../../shared/common/domain/http-response';
import { ILambdaRequest } from '../../shared/common/domain/lambda-request';
import UserService from '../../shared/common/service/user-service';
import moment from 'moment';

export default class UserFunction {
    private service: UserService;
    
    constructor() {
        this.service = new UserService();
    }

    public async add(request: ILambdaRequest){
        try {
            const body = request.event.body ? request.event.body : request.event;
            const userData = JSON.parse(body);
            const { ...data } = userData;
            await this.service.save({ ...data, creationDate: moment(new Date()).toDate().toISOString() })    
            const response: HttpResponse = new HttpResponse(
                200,
                JSON.stringify(data)
            );
            request.callback(null, response);
        }catch(error){
            const responseErr: HttpResponse = new HttpResponse(
                501,
                JSON.stringify(error)
            );
            request.callback(error, responseErr);
        };
    }
}