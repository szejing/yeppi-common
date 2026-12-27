export type PhoneIdentity = {
    dialCode: string;
    nationalNumber: string;
};
export type FormattedPhone = {
    display: string;
    tel: string;
};
/**
 * One pass of the industry numbering plan.
 * A possible number supplies the dial code and national number to store.
 * An impossible number keeps the selected dial code and the typed digits.
 */
export declare const parsePhoneIdentity: (dialCode?: string | null, nationalNumber?: string | null) => PhoneIdentity;
/**
 * Staff-facing phone text plus an E.164 tel value.
 * Display uses the numbering plan's national format, with the dial code in parentheses.
 */
export declare const formatPhone: (dialCode?: string | null, nationalNumber?: string | null) => FormattedPhone;
//# sourceMappingURL=phone-identity.d.ts.map