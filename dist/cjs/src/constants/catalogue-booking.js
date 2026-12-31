"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BOOKING_FORM_LIMITS = exports.CATALOGUE_API_PATH = exports.CATALOGUE_TIMEZONE = void 0;
exports.CATALOGUE_TIMEZONE = 'Asia/Kuala_Lumpur';
/** Same form as `API_PATH.PROD`: call `/api/<path>` with the `x-merchant-id` header. */
exports.CATALOGUE_API_PATH = {
    BASE: 'catalogue',
    ITEMS: 'catalogue/items',
    ENQUIRIES: 'catalogue/enquiries',
    CUSTOMER_ENQUIRIES: 'catalogue/customer/enquiries',
    ADMIN_SETTINGS: 'catalogue/admin/settings',
    ADMIN_ITEMS: 'catalogue/admin/items',
    ADMIN_FORMS: 'catalogue/admin/forms',
    ADMIN_ENQUIRIES: 'catalogue/admin/enquiries',
    ADMIN_VENUE_BOOKINGS: 'catalogue/admin/venue-bookings',
    ADMIN_VENUE_BLOCKS: 'catalogue/admin/venue-blocks',
    ADMIN_VENUE_OCCUPANCY: 'catalogue/admin/venue-occupancy',
};
exports.BOOKING_FORM_LIMITS = {
    MAX_FIELDS: 50,
    MAX_CHOICES: 50,
    MAX_LABEL_LENGTH: 200,
    MAX_SHORT_TEXT_LENGTH: 255,
    MAX_LONG_TEXT_LENGTH: 5000,
};
