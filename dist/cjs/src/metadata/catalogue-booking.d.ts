import type { BookingFormFieldType, BookingFormTemplateStatus, BookingTimeMode, CatalogueEnquirySource, CatalogueEnquiryStatus, VenueOccupancyType } from '../enum/catalogue-booking';
/** ISO 8601 timestamp string. */
type IsoDateTime = string;
/** Resolved mode on every public product listing and detail. */
export type ProductCatalogueSummary = {
    is_catalogue_mode: boolean;
    is_online_purchasable: boolean;
    booking_time_mode: BookingTimeMode;
    requires_schedule: boolean;
    has_form: boolean;
};
export type CatalogueMerchantSettings = {
    merchant_catalogue_mode: boolean;
};
export type CatalogueSessionInput = {
    id?: string;
    label?: string | null;
    start_date_time: IsoDateTime;
    end_date_time: IsoDateTime;
};
export type CatalogueSession = {
    id: string;
    label: string | null;
    start_date_time: IsoDateTime;
    end_date_time: IsoDateTime;
};
export type CatalogueScheduleConfig = {
    booking_time_mode: BookingTimeMode;
    min_duration_minutes: number | null;
    max_duration_minutes: number | null;
    booking_notice_minutes: number;
    capacity: number | null;
};
export type CatalogueItemConfigInput = CatalogueScheduleConfig & {
    item_catalogue_mode: boolean;
    form_template_id: string | null;
    sessions: CatalogueSessionInput[];
};
export type CatalogueItemConfig = CatalogueScheduleConfig & {
    prod_code: string;
    is_eligible: boolean;
    merchant_catalogue_mode: boolean;
    item_catalogue_mode: boolean;
    is_catalogue_mode: boolean;
    requires_schedule: boolean;
    venue_code: string | null;
    form_template_id: string | null;
    sessions: CatalogueSession[];
};
export type BookingFormChoice = {
    id: string;
    label: string;
};
export type BookingFormField = {
    id: string;
    type: BookingFormFieldType;
    label: string;
    help_text: string | null;
    required: boolean;
    choices: BookingFormChoice[];
};
export type BookingFormFieldInput = {
    id?: string;
    type: BookingFormFieldType;
    label: string;
    help_text?: string | null;
    required?: boolean;
    choices?: {
        id?: string;
        label: string;
    }[];
};
/** short/long text: string; whole_number: integer; yes_no: boolean; single_choice: choice id; multi_choice: choice ids. */
export type BookingFormAnswerValue = string | number | boolean | string[];
export type BookingFormAnswers = Record<string, BookingFormAnswerValue>;
export type BookingFormStoredAnswer = {
    field_id: string;
    type: BookingFormFieldType;
    label: string;
    value: BookingFormAnswerValue;
    choices: BookingFormChoice[];
};
export type PublicBookingForm = {
    form_version_id: string;
    version: number;
    title: string;
    description: string | null;
    fields: BookingFormField[];
};
export type BookingFormTemplateInput = {
    name: string;
    title: string;
    description?: string | null;
    fields: BookingFormFieldInput[];
};
export type BookingFormVersion = PublicBookingForm & {
    published_at: IsoDateTime;
    published_by: string | null;
};
export type BookingFormTemplate = {
    id: string;
    name: string;
    title: string;
    description: string | null;
    status: BookingFormTemplateStatus;
    draft_fields: BookingFormField[];
    published_version: BookingFormVersion | null;
    assigned_prod_codes: string[];
    created_at: IsoDateTime;
    updated_at: IsoDateTime;
};
export type CatalogueItemDetail = ProductCatalogueSummary & {
    prod_code: string;
    name: string;
    prod_type: string;
    timezone: string;
    variants: {
        variant_code: string;
        name: string;
    }[];
    schedule_config: (CatalogueScheduleConfig & {
        duration_minutes: number | null;
    }) | null;
    form: PublicBookingForm | null;
};
export type CatalogueTimeRange = {
    start_date_time: IsoDateTime;
    end_date_time: IsoDateTime;
};
export type CatalogueAvailability = {
    prod_code: string;
    booking_time_mode: BookingTimeMode;
    timezone: string;
    date: string | null;
    duration_minutes: number | null;
    min_duration_minutes: number | null;
    max_duration_minutes: number | null;
    booking_notice_minutes: number;
    capacity: number | null;
    earliest_start_date_time: IsoDateTime;
    opening_hours: CatalogueTimeRange | null;
    slots: CatalogueTimeRange[];
    available_ranges: CatalogueTimeRange[];
    sessions: (CatalogueSession & {
        is_available: boolean;
    })[];
};
/** FIXED_DURATION: start only. FLEXIBLE_DURATION: start and end. FIXED_SESSION: session_id. */
export type CatalogueScheduleInput = {
    start_date_time?: IsoDateTime;
    end_date_time?: IsoDateTime;
    session_id?: string;
    headcount?: number;
};
export type CatalogueEnquirySchedule = CatalogueTimeRange & {
    booking_time_mode: BookingTimeMode;
    timezone: string;
    duration_minutes: number;
    headcount: number;
    session_id: string | null;
    session_label: string | null;
};
export type CatalogueContact = {
    customer_name: string;
    dial_code: string;
    phone_no: string;
    email_address: string;
};
export type SubmitCatalogueEnquiryInput = CatalogueContact & {
    idempotency_key: string;
    prod_code: string;
    prod_variant_code?: string | null;
    quantity?: number;
    schedule?: CatalogueScheduleInput | null;
    form_version_id?: string | null;
    answers?: BookingFormAnswers | null;
};
export type CatalogueEnquiryReceipt = {
    reference: string;
    status: CatalogueEnquiryStatus;
    prod_code: string;
    prod_name: string;
    prod_variant_name: string | null;
    quantity: number;
    schedule: CatalogueEnquirySchedule | null;
    submitted_at: IsoDateTime;
};
export type CatalogueEnquirySummary = CatalogueEnquiryReceipt & CatalogueContact & {
    id: string;
    source: CatalogueEnquirySource;
    customer_no: string | null;
    prod_variant_code: string | null;
    venue_code: string | null;
    appointment_code: string | null;
    external_quote_ref: string | null;
    decided_at: IsoDateTime | null;
    decided_by: string | null;
    updated_at: IsoDateTime;
};
export type CatalogueEnquiryActivity = {
    id: number;
    kind: 'status' | 'schedule' | 'note' | 'reference';
    status?: CatalogueEnquiryStatus;
    actor: string;
    at: string;
};
export type CatalogueEnquiryDetail = CatalogueEnquirySummary & {
    activity?: CatalogueEnquiryActivity[];
    internal_note: string | null;
    decision_reason: string | null;
    form_version_id: string | null;
    form_version: number | null;
    form_title: string | null;
    answers: BookingFormStoredAnswer[];
};
export type CatalogueEnquiryList = {
    items: CatalogueEnquirySummary[];
    total: number;
    limit: number;
    offset: number;
};
export type CatalogueEnquiryDecisionInput = {
    status: CatalogueEnquiryStatus.IN_PROGRESS | CatalogueEnquiryStatus.CONFIRMED | CatalogueEnquiryStatus.DECLINED | CatalogueEnquiryStatus.CANCELLED;
    reason?: string | null;
};
export type CatalogueEnquiryHandlingInput = {
    external_quote_ref?: string | null;
    internal_note?: string | null;
};
export type VenueBlockInput = CatalogueTimeRange & {
    venue_code: string;
    reason?: string | null;
};
export type VenueOccupancyEntry = CatalogueTimeRange & {
    type: VenueOccupancyType;
    id: string;
    venue_code: string;
    title: string;
    enquiry_id: string | null;
    enquiry_reference: string | null;
    appointment_code: string | null;
    order_no: string | null;
    customer_name: string | null;
    dial_code: string | null;
    phone_no: string | null;
    email_address: string | null;
    headcount: number | null;
    reason: string | null;
};
export {};
//# sourceMappingURL=catalogue-booking.d.ts.map