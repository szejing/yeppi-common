"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SOCIALMEDIA = exports.EASYPARCEL = exports.ANALYTICS = exports.EMAIL = exports.STRIPE = exports.FIUU = exports.APPOINTMENT = exports.PRODUCT = exports.ORDER = exports.GENERAL = exports.MERCHANT = void 0;
exports.MERCHANT = {
    ID: 'MerchantId',
    NAME: 'MerchantName',
    LOGO: 'Logo',
    SHORT_DESC: 'ShortDesc',
    THUMBNAIL: 'Thumbnail',
    BANNER: 'Banner',
    PACKAGE: 'Package',
    ACCOUNT_STATUS: 'AccountStatus',
    HIDE_STORE: 'HideStore',
    HIDE_STORE_ADDRESS: 'HideStoreAddress',
    HIDE_STORE_EMAIL: 'HideStoreEmail',
    STORE_HANDLE: 'StoreHandle',
    STORE_HANDLE_LOCKED: 'StoreHandleLocked',
    THEME_PRIMARY_COLOUR: 'ThemePrimaryColour',
    COMPANY_NAME: 'CompanyName',
    COMPANY_SSM: 'CompanySsm',
    COMPANY_EMAIL_ADDRESS: 'CompanyEmailAddress',
    COMPANY_WEBSITE: 'CompanyWebsite',
    CONTACT_PERSON: 'ContactPerson',
    PHONE_NO: 'PhoneNo',
    DIAL_CODE: 'DialCode',
    JOINED_DATE: 'JoinedDate',
    EXPIRED_DATE: 'ExpiredDate',
    SUBS_DURATION: 'SubscriptionDuration',
    ADDRESS1: 'Address1',
    ADDRESS2: 'Address2',
    ADDRESS3: 'Address3',
    ADDRESS_CITY: 'AddressCity',
    ADDRESS_COUNTRY: 'AddressCountry',
    ADDRESS_STATE: 'AddressState',
    ADDRESS_POSTAL_CODE: 'AddressPostalCode',
    LATITUDE: 'Latitude',
    LONGITUDE: 'Longitude',
    OPERATION_OFF_DAYS: 'OperationOffDays',
    OPERATION_START_TIME: 'OperationStartTime',
    OPERATION_END_TIME: 'OperationEndTime',
};
exports.GENERAL = {
    MAX_PRODUCTS: 'MaxProducts',
    MERCHANT_ID: 'MerchantId',
    HOST_URL: 'HostUrl',
    SECRET_KEY: 'SecretKey',
};
exports.ORDER = {
    PREFIX_INVOICE_NO: 'PrefixInvoiceNo',
    LAST_INVOICE_NO: 'LastInvoiceNo',
    MIN_INVOICE_NO_LENGTH: 'MinInvoiceNoLength',
    INITIAL_INVOICE_NO: 'InitialInvoiceNo',
    AUTO_CONFIRM_CASH_ORDER: 'AutoConfirmCashOrder',
    ORDER_COMPLETION_VALIDATION: 'OrderCompletionValidation',
};
exports.PRODUCT = {
    HIDE_LONG_DESC: 'HideLongDesc',
    PRODUCT_LINE_IDENTITY: 'ProductLineIdentity',
    VARIANT_LINE_IDENTITY: 'VariantLineIdentity',
    PURGE_DELETED_CATALOG_MEDIA: 'PurgeDeletedCatalogMedia',
    PRE_ORDER_MESSAGE: 'PreOrderMessage',
    THRESHOLD_SHOW_STOCK_BALANCE: 'ThresholdShowStockBalance',
    CATALOGUE_MODE: 'CatalogueMode',
};
exports.APPOINTMENT = {
    AUTO_CONFIRM: 'AutoConfirm',
};
exports.FIUU = {
    V_KEY: 'FiuuVKey',
    S_KEY: 'FiuuSKey',
    USE_EXT_FORMAT: 'FiuuExtFormat',
    AUTO_REFUND: 'FiuuAutoRefund',
};
exports.STRIPE = {
    WEBHOOK_SECRET: 'StripeWebhookSecret',
    AUTO_REFUND: 'StripeAutoRefund',
};
exports.EMAIL = {
    INVOICE: 'SendInvoice',
    RECEIPT: 'SendReceipt',
    REFUND: 'SendRefund',
    CANCEL: 'SendCancel',
    APPOINTMENT: 'SendAppointment',
    CATALOGUE_ENQUIRY: 'SendCatalogueEnquiry',
    WELCOME: 'SendWelcome',
    ORDER_CONFIRMATION: 'SendOrderConfirmation',
    PENDING_PAYMENT: 'SendPendingPayment',
    SHIPPED: 'SendShipped',
    ADMIN_RECEIVE_EMAIL_UPDATE: 'AdminReceiveEmailUpdate',
    /** Optional merchant From address; empty falls back to platform MAIL_FROM. */
    FROM_EMAIL: 'FromEmail',
    SMTP_HOST: 'SmtpHost',
    SMTP_PORT: 'SmtpPort',
    SMTP_USER: 'SmtpUser',
    SMTP_PASSWORD: 'SmtpPassword',
};
exports.ANALYTICS = {
    GOOGLE_ANALYTICS_MEASUREMENT_ID: 'GoogleAnalyticsMeasurementId',
};
exports.EASYPARCEL = {
    CONNECTION: 'Connection',
    COURIER_HANDOVER: 'CourierHandover',
    DROPOFF_POINT: 'DropoffPoint',
    ACCESS_TOKEN: 'AccessToken',
    REFRESH_TOKEN: 'RefreshToken',
};
exports.SOCIALMEDIA = {
    WHATSAPP_URL: 'WhatsAppUrl',
    FACEBOOK_URL: 'FacebookUrl',
    INSTAGRAM_URL: 'InstagramUrl',
    TIKTOK_URL: 'TikTokUrl',
    YOUTUBE_URL: 'YoutubeUrl',
    LINKEDIN_URL: 'LinkedInUrl',
    TWITTER_URL: 'TwitterUrl',
    REDDIT_URL: 'RedditUrl',
    SNAPCHAT_URL: 'SnapchatUrl',
    TELEGRAM_URL: 'TelegramUrl',
    LAZADA_URL: 'LazadaUrl',
    SHOPEE_URL: 'ShopeeUrl',
    DISCORD_URL: 'DiscordUrl',
    WEBSITE_URL: 'WebsiteUrl',
};
