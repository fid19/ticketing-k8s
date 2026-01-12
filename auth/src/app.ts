import express, { json } from 'express'
import { currentUserRouter } from './routes/current-user'
import { signinRouter } from './routes/signin'
import { signoutRouter } from './routes/signout'
import { signupRouter } from './routes/signup'
import { NotFoundError, errorHandler } from '@groqorg/common'
import 'express-async-errors'
import cookieSession from 'cookie-session'

const app = express()

app.use(json())

app.set('trust proxy', true)

app.use(cookieSession({
    secure: false,
    signed: false,
}))

app.use(currentUserRouter)
app.use(signinRouter)
app.use(signoutRouter)
app.use(signupRouter)


app.all('*', async (req, res, next) => {
    throw new NotFoundError()
})

app.use(errorHandler)


export {app}