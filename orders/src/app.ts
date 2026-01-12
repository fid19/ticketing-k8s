import express, { json } from 'express'

import { NotFoundError, currentUser, errorHandler } from '@groqorg/common'
import 'express-async-errors'
import cookieSession from 'cookie-session'
import { createTicketRouter } from './routes/new'
import { showTicketRouter } from './routes/show'
import { IndexTicketRouter } from './routes'
import { updateTicketRouter } from './routes/update'

const app = express()

app.use(json())

app.set('trust proxy', true)

app.use(cookieSession({
    secure: false,
    signed: false,
}))

app.use(currentUser)
app.use(createTicketRouter)
app.use(showTicketRouter)
app.use(IndexTicketRouter)
app.use(updateTicketRouter)

app.all('*', async (req, res, next) => {
    console.log(req.path)
    throw new NotFoundError()
})


app.use(errorHandler)


export {app}