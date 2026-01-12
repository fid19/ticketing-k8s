import { CustomError } from "./custom-error"



export class NotFoundError extends CustomError {
    statusCode = 404
    reason = 'Path does not exist'

    constructor (){
        super('Path not found')
        Object.setPrototypeOf(this, NotFoundError.prototype)
    }

    serializeError() {
        return [{
            message: this.reason
        }]
    }
}