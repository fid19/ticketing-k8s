import express, { json } from 'express'

import { NotFoundError, currentUser, errorHandler } from '@groqorg/common'
import 'express-async-errors'
import cookieSession from 'cookie-session'
import { deleteOrderRouter } from './routes/delete'
import { indexOrderRouter } from './routes'
import { newOrderRouter } from './routes/new'
import { showOrderRouter } from './routes/show'


const app = express()

app.use(json())

app.set('trust proxy', true)

app.use(cookieSession({
    secure: false,
    signed: false,
}))

app.use(currentUser)
app.use(showOrderRouter)
app.use(newOrderRouter)
app.use(indexOrderRouter)
app.use(deleteOrderRouter)

app.all('*', async (req, res, next) => {
    console.log(req.path)
    throw new NotFoundError()
})


app.use(errorHandler)


export {app}