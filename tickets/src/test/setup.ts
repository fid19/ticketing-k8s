import {MongoMemoryServer} from 'mongodb-memory-server'
import mongoose from 'mongoose'
import { afterAll, beforeAll, beforeEach } from '@jest/globals'
import { app } from '../app'
import request from 'supertest'
import jwt from 'jsonwebtoken'


declare global {
    
    var signin: () => string[]

}

let mongo:any 

jest.mock('../nats-wrapper')

beforeAll(async () => {
    jest.clearAllMocks()
    process.env.JWT_KEY = 'ASDSDA'
    mongo = await MongoMemoryServer.create();
    
    const mongoUri = mongo.getUri()

    await mongoose.connect(mongoUri)
})


beforeEach(async () => {
    if (mongoose.connection.db) {
        const collections = await mongoose.connection.db.collections()

        for (let collection of collections) {
            await collection.deleteMany({})
        }
    }
})

afterAll(async () => {
    if (mongo) {
        await mongo.stop()
    }

    await mongoose.connection.close()
})

global.signin = () => {
    const email = 'test@test.com'
    const id = new mongoose.Types.ObjectId().toHexString()
    const payload = {
        email,
        id
    }

    const token = jwt.sign(payload, process.env.JWT_KEY!)

    const session = { jwt: token}

    const sessionJSON = JSON.stringify(session)

    const base64 = Buffer.from(sessionJSON).toString('base64')
    
    return [`session=${base64}`]
}