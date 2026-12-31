"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationSeverity = exports.NotificationType = void 0;
var NotificationType;
(function (NotificationType) {
    NotificationType["NEW_ORDER"] = "new_order";
    NotificationType["ORDER_PENDING_PAYMENT"] = "order_pending_payment";
    NotificationType["ORDER_CANCELLED"] = "order_cancelled";
    NotificationType["ORDER_REQUIRES_ACTION"] = "order_requires_action";
    NotificationType["ORDER_STATUS_CHANGED"] = "order_status_changed";
    NotificationType["NEW_APPOINTMENT"] = "new_appointment";
    NotificationType["TODAY_APPOINTMENTS"] = "today_appointments";
    NotificationType["APPOINTMENT_TO_RESCHEDULE"] = "appointment_to_reschedule";
    NotificationType["PRODUCT_IMAGE_IMPORT_FAILED"] = "product_image_import_failed";
    NotificationType["PLATFORM_ANNOUNCEMENT"] = "platform_announcement";
    NotificationType["NEW_ENQUIRY"] = "new_enquiry";
})(NotificationType || (exports.NotificationType = NotificationType = {}));
var NotificationSeverity;
(function (NotificationSeverity) {
    NotificationSeverity["INFO"] = "info";
    NotificationSeverity["WARNING"] = "warning";
    NotificationSeverity["CRITICAL"] = "critical";
})(NotificationSeverity || (exports.NotificationSeverity = NotificationSeverity = {}));
