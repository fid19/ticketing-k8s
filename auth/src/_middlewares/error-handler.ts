import type { Request, Response, NextFunction } from 'express'
import { CustomError } from '../_errors/custom-error'

export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
    
    
    if (err instanceof CustomError) {
        // console.log(err.message)
        return res.status(err.statusCode).send({errors: err.serializeError()})
    }


    return res.status(400).send({
        errors: [{
            message: 'Something went wrong!'
        }]
    })
}