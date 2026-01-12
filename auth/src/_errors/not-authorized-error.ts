import { CustomError } from "./custom-error";

export class NotAuthorizedError extends CustomError {
    statusCode = 401

    constructor() {
        super('Unauthorized User')

        Object.setPrototypeOf(this, NotAuthorizedError.prototype)
    }

    serializeError(): { message: string; field?: string; }[] {
        return([{
            message: this.message
        }])
    }
}