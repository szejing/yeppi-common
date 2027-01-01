"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatalogueErrorCode = exports.VenueOccupancyType = exports.BookingFormTemplateStatus = exports.BookingFormFieldType = exports.CatalogueEnquirySource = exports.CatalogueEnquiryStatus = exports.BookingTimeMode = void 0;
var BookingTimeMode;
(function (BookingTimeMode) {
    BookingTimeMode["FixedDuration"] = "FIXED_DURATION";
    BookingTimeMode["FlexibleDuration"] = "FLEXIBLE_DURATION";
    BookingTimeMode["FixedSession"] = "FIXED_SESSION";
})(BookingTimeMode || (exports.BookingTimeMode = BookingTimeMode = {}));
var CatalogueEnquiryStatus;
(function (CatalogueEnquiryStatus) {
    CatalogueEnquiryStatus["PENDING"] = "pending";
    CatalogueEnquiryStatus["IN_PROGRESS"] = "in_progress";
    CatalogueEnquiryStatus["CONFIRMED"] = "confirmed";
    CatalogueEnquiryStatus["DECLINED"] = "declined";
    CatalogueEnquiryStatus["CANCELLED"] = "cancelled";
})(CatalogueEnquiryStatus || (exports.CatalogueEnquiryStatus = CatalogueEnquiryStatus = {}));
var CatalogueEnquirySource;
(function (CatalogueEnquirySource) {
    CatalogueEnquirySource["ONLINE"] = "online";
    CatalogueEnquirySource["STAFF"] = "staff";
})(CatalogueEnquirySource || (exports.CatalogueEnquirySource = CatalogueEnquirySource = {}));
var BookingFormFieldType;
(function (BookingFormFieldType) {
    BookingFormFieldType["SHORT_TEXT"] = "short_text";
    BookingFormFieldType["LONG_TEXT"] = "long_text";
    BookingFormFieldType["WHOLE_NUMBER"] = "whole_number";
    BookingFormFieldType["YES_NO"] = "yes_no";
    BookingFormFieldType["SINGLE_CHOICE"] = "single_choice";
    BookingFormFieldType["MULTI_CHOICE"] = "multi_choice";
})(BookingFormFieldType || (exports.BookingFormFieldType = BookingFormFieldType = {}));
var BookingFormTemplateStatus;
(function (BookingFormTemplateStatus) {
    BookingFormTemplateStatus["DRAFT"] = "draft";
    BookingFormTemplateStatus["PUBLISHED"] = "published";
    BookingFormTemplateStatus["ARCHIVED"] = "archived";
})(BookingFormTemplateStatus || (exports.BookingFormTemplateStatus = BookingFormTemplateStatus = {}));
var VenueOccupancyType;
(function (VenueOccupancyType) {
    VenueOccupancyType["BOOKING"] = "booking";
    VenueOccupancyType["BLOCK"] = "block";
    VenueOccupancyType["LEGACY_APPOINTMENT"] = "legacy_appointment";
})(VenueOccupancyType || (exports.VenueOccupancyType = VenueOccupancyType = {}));
var CatalogueErrorCode;
(function (CatalogueErrorCode) {
    CatalogueErrorCode["CATALOGUE_MODE_REQUIRED"] = "CATALOGUE_MODE_REQUIRED";
    CatalogueErrorCode["CATALOGUE_ITEM_NOT_PURCHASABLE"] = "CATALOGUE_ITEM_NOT_PURCHASABLE";
    CatalogueErrorCode["CATALOGUE_ITEM_NOT_ELIGIBLE"] = "CATALOGUE_ITEM_NOT_ELIGIBLE";
    CatalogueErrorCode["CATALOGUE_ITEM_NOT_FOUND"] = "CATALOGUE_ITEM_NOT_FOUND";
    CatalogueErrorCode["INVALID_CATALOGUE_CONFIG"] = "INVALID_CATALOGUE_CONFIG";
    CatalogueErrorCode["INVALID_CONTACT"] = "INVALID_CONTACT";
    CatalogueErrorCode["SCHEDULE_REQUIRED"] = "SCHEDULE_REQUIRED";
    CatalogueErrorCode["SCHEDULE_NOT_ALLOWED"] = "SCHEDULE_NOT_ALLOWED";
    CatalogueErrorCode["INVALID_SCHEDULE"] = "INVALID_SCHEDULE";
    CatalogueErrorCode["CAPACITY_EXCEEDED"] = "CAPACITY_EXCEEDED";
    CatalogueErrorCode["SESSION_UNAVAILABLE"] = "SESSION_UNAVAILABLE";
    CatalogueErrorCode["VENUE_CONFLICT"] = "VENUE_CONFLICT";
    CatalogueErrorCode["IDEMPOTENCY_CONFLICT"] = "IDEMPOTENCY_CONFLICT";
    CatalogueErrorCode["ENQUIRY_NOT_FOUND"] = "ENQUIRY_NOT_FOUND";
    CatalogueErrorCode["INVALID_ENQUIRY_TRANSITION"] = "INVALID_ENQUIRY_TRANSITION";
    CatalogueErrorCode["BLOCK_NOT_FOUND"] = "BLOCK_NOT_FOUND";
    CatalogueErrorCode["FORM_NOT_FOUND"] = "FORM_NOT_FOUND";
    CatalogueErrorCode["FORM_NOT_AVAILABLE"] = "FORM_NOT_AVAILABLE";
    CatalogueErrorCode["FORM_SCHEMA_INVALID"] = "FORM_SCHEMA_INVALID";
    CatalogueErrorCode["FORM_SCHEMA_STALE"] = "FORM_SCHEMA_STALE";
    CatalogueErrorCode["FORM_ANSWERS_INVALID"] = "FORM_ANSWERS_INVALID";
    CatalogueErrorCode["VENUE_APPOINTMENT_PROTECTED"] = "VENUE_APPOINTMENT_PROTECTED";
})(CatalogueErrorCode || (exports.CatalogueErrorCode = CatalogueErrorCode = {}));
