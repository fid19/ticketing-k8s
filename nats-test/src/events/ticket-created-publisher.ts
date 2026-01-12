import { Publisher } from "@groqorg/common";
import { Subjects } from "@groqorg/common";
import type { TicketCreatedEvent } from "@groqorg/common";



export class TicketCreatedPubllisher extends Publisher<TicketCreatedEvent> {
    readonly subject = Subjects.TicketCreated 
}