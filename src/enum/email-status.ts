/** Outbound email attempt state. Ticket delivery uses every value. */
export enum EmailStatus {
	PENDING = 'pending',
	UNCERTAIN = 'uncertain',
	UNAVAILABLE = 'unavailable',
	SENDING = 'sending',
	SENT = 'sent',
	FAILED = 'failed',
}
