import request from 'supertest';
import { app } from '../../app'


it('fails when a email that does not exisit is supplied', async () => {
    return request(app)
        .post('/api/users/signin')
        .send({
            email: 'test@gmail.com',
            password: 'password'
        })
        .expect(400)

})

it('fails when an incorrect password is supplied', async () => {
    await request(app)
        .post('/api/users/signup')
        .send({
            email: 'test@email.com',
            password: 'password'
        })
        .expect(201);

    await request(app)
        .post('/api/users/signin')
        .send({
            email: 'test@email.com',
            password: 'passwor'
        })
        .expect(400)
})

it('it responds with a cookie when given valid credentials', async () => {
    await request(app)
        .post('/api/users/signup')
        .send({
            email: 'test@email.com',
            password: 'password'
        })
        .expect(201);

   

    const requests = await request(app)
        .post('/api/users/signin')
        .send({
            email: 'test@email.com',
            password: 'password'
        })
        .expect(200)

    expect(requests.get('Set-Cookie')).toBeDefined()
})