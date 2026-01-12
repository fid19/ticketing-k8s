import express, { type Request, type Response } from 'express'
import { body, validationResult } from 'express-validator'
import { RequestValidationError, BadRequestError, validateRequest } from '@groqorg/common'
import { User } from '../models/user'
import 'express-async-errors'
import { Password } from '../services/password'
import jwt from 'jsonwebtoken'

const router = express.Router()

router.post('/api/users/signin', [body('email').isEmail().withMessage('Email must be valid'), body('password').trim().notEmpty().withMessage('You must supply a password')], validateRequest, async (req:Request, res:Response) => {
    
    const {email, password} = req.body

    const existingUser = await User.findOne({
        email
    })

    if(!existingUser) {
        throw new BadRequestError('Incorrect Username or Password')
    }

    const passwordMatch = await Password.compare(existingUser.password, password)
    

    if (!passwordMatch) {
         throw new BadRequestError('Incorrect Username or Password')
    }


    const userJwt = jwt.sign({
        email: existingUser.email,
        id: existingUser.id

    }, process.env.JWT_KEY!)

    req.session = {
        jwt: userJwt
    }

    return res.status(200).send(existingUser)    
})


export { router as signinRouter }