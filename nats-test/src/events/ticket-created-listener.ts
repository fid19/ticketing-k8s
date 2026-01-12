import type { Message, Stan } from "node-nats-streaming";
import { Listener } from "@groqorg/common";
import type { TicketCreatedEvent } from "@groqorg/common";
import { Subjects } from "@groqorg/common";

export class TicketCreatedListener extends Listener<TicketCreatedEvent> {
    readonly subject = Subjects.TicketCreated
    queueGroupName = 'payments-service'

    onMessage(data: TicketCreatedEvent['data'], msg: Message) {
        console.log('Event data!', data);
        msg.ack()
    }

    constructor(client: Stan) {
        super(client)
    }

}