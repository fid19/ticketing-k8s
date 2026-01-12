import nats from 'node-nats-streaming';
import { randomBytes } from 'node:crypto';
import { TicketCreatedPubllisher } from './events/ticket-created-publisher.js';

const client = nats.connect('ticketing', randomBytes(4).toString('hex'), {
    url: 'http://localhost:4222',

});

client.on('connect', async () => {
    console.log('Publisher connected to  NATS')


    const data = {
        id: '123',
        title: 'concert',
        price: 20
    };

    const publisher = new TicketCreatedPubllisher(client)

    try {
        await publisher.publish(data)
    } catch(err) {
        console.error(err)
    }
})

