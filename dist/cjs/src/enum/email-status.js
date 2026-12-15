"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailStatus = void 0;
/** Outbound email attempt state. Ticket delivery uses every value. */
var EmailStatus;
(function (EmailStatus) {
    EmailStatus["PENDING"] = "pending";
    EmailStatus["UNCERTAIN"] = "uncertain";
    EmailStatus["UNAVAILABLE"] = "unavailable";
    EmailStatus["SENDING"] = "sending";
    EmailStatus["SENT"] = "sent";
    EmailStatus["FAILED"] = "failed";
})(EmailStatus || (exports.EmailStatus = EmailStatus = {}));
