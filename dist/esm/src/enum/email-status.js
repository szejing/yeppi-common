/** Outbound email attempt state. Ticket delivery uses every value. */
export var EmailStatus;
(function (EmailStatus) {
    EmailStatus["PENDING"] = "pending";
    EmailStatus["UNCERTAIN"] = "uncertain";
    EmailStatus["UNAVAILABLE"] = "unavailable";
    EmailStatus["SENDING"] = "sending";
    EmailStatus["SENT"] = "sent";
    EmailStatus["FAILED"] = "failed";
})(EmailStatus || (EmailStatus = {}));
