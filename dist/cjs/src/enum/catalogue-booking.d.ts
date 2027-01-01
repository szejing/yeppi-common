export declare enum BookingTimeMode {
    FixedDuration = "FIXED_DURATION",
    FlexibleDuration = "FLEXIBLE_DURATION",
    FixedSession = "FIXED_SESSION"
}
export declare enum CatalogueEnquiryStatus {
    PENDING = "pending",
    IN_PROGRESS = "in_progress",
    CONFIRMED = "confirmed",
    DECLINED = "declined",
    CANCELLED = "cancelled"
}
export declare enum CatalogueEnquirySource {
    ONLINE = "online",
    STAFF = "staff"
}
export declare enum BookingFormFieldType {
    SHORT_TEXT = "short_text",
    LONG_TEXT = "long_text",
    WHOLE_NUMBER = "whole_number",
    YES_NO = "yes_no",
    SINGLE_CHOICE = "single_choice",
    MULTI_CHOICE = "multi_choice"
}
export declare enum BookingFormTemplateStatus {
    DRAFT = "draft",
    PUBLISHED = "published",
    ARCHIVED = "archived"
}
export declare enum VenueOccupancyType {
    BOOKING = "booking",
    BLOCK = "block",
    LEGACY_APPOINTMENT = "legacy_appointment"
}
export declare enum CatalogueErrorCode {
    CATALOGUE_MODE_REQUIRED = "CATALOGUE_MODE_REQUIRED",
    CATALOGUE_ITEM_NOT_PURCHASABLE = "CATALOGUE_ITEM_NOT_PURCHASABLE",
    CATALOGUE_ITEM_NOT_ELIGIBLE = "CATALOGUE_ITEM_NOT_ELIGIBLE",
    CATALOGUE_ITEM_NOT_FOUND = "CATALOGUE_ITEM_NOT_FOUND",
    INVALID_CATALOGUE_CONFIG = "INVALID_CATALOGUE_CONFIG",
    INVALID_CONTACT = "INVALID_CONTACT",
    SCHEDULE_REQUIRED = "SCHEDULE_REQUIRED",
    SCHEDULE_NOT_ALLOWED = "SCHEDULE_NOT_ALLOWED",
    INVALID_SCHEDULE = "INVALID_SCHEDULE",
    CAPACITY_EXCEEDED = "CAPACITY_EXCEEDED",
    SESSION_UNAVAILABLE = "SESSION_UNAVAILABLE",
    VENUE_CONFLICT = "VENUE_CONFLICT",
    IDEMPOTENCY_CONFLICT = "IDEMPOTENCY_CONFLICT",
    ENQUIRY_NOT_FOUND = "ENQUIRY_NOT_FOUND",
    INVALID_ENQUIRY_TRANSITION = "INVALID_ENQUIRY_TRANSITION",
    BLOCK_NOT_FOUND = "BLOCK_NOT_FOUND",
    FORM_NOT_FOUND = "FORM_NOT_FOUND",
    FORM_NOT_AVAILABLE = "FORM_NOT_AVAILABLE",
    FORM_SCHEMA_INVALID = "FORM_SCHEMA_INVALID",
    FORM_SCHEMA_STALE = "FORM_SCHEMA_STALE",
    FORM_ANSWERS_INVALID = "FORM_ANSWERS_INVALID",
    VENUE_APPOINTMENT_PROTECTED = "VENUE_APPOINTMENT_PROTECTED"
}
//# sourceMappingURL=catalogue-booking.d.ts.map