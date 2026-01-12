import { Publisher, Subjects, TicketUpdatedEvent } from '@groqorg/common'


export class TicketUpdatedPublisher extends Publisher<TicketUpdatedEvent> {
    readonly subject = Subjects.TicketUpdated;
}