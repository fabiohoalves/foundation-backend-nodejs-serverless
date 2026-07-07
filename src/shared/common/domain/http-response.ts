export class HttpResponse {
    statusCode: number;
    headers: {
        [key: string]: string | boolean
    } = {
            'content-type': 'application/json',
            'Access-Control-Allow-Origin': '*',
        };
    body: string;

    constructor(statusCode: number, body: string, totalResults = null) {
        this.statusCode = statusCode;
        this.body = body;
    }
}
