"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatPhone = exports.parsePhoneIdentity = void 0;
const libphonenumber_js_1 = require("libphonenumber-js");
const PREFERRED_COUNTRY_FOR_CALLING_CODE = {
    '1': 'US',
    '7': 'RU',
    '44': 'GB',
    '61': 'AU',
};
const digitsOnly = (value) => String(value ?? '').replace(/\D/g, '');
const countryForCallingCode = (callingCode) => {
    const preferred = PREFERRED_COUNTRY_FOR_CALLING_CODE[callingCode];
    if (preferred)
        return preferred;
    return (0, libphonenumber_js_1.getCountries)().find((country) => (0, libphonenumber_js_1.getCountryCallingCode)(country) === callingCode);
};
/**
 * One pass of the industry numbering plan.
 * A possible number supplies the dial code and national number to store.
 * An impossible number keeps the selected dial code and the typed digits.
 */
const parsePhoneIdentity = (dialCode, nationalNumber) => {
    const selectedDial = digitsOnly(dialCode);
    const typedDigits = digitsOnly(nationalNumber);
    const raw = String(nationalNumber ?? '').trim();
    const country = countryForCallingCode(selectedDial);
    const parsed = raw
        ? country
            ? (0, libphonenumber_js_1.parsePhoneNumberFromString)(raw, country)
            : (0, libphonenumber_js_1.parsePhoneNumberFromString)(raw)
        : undefined;
    if (parsed?.isPossible() && parsed.countryCallingCode && parsed.nationalNumber) {
        return {
            dialCode: parsed.countryCallingCode,
            nationalNumber: parsed.nationalNumber,
        };
    }
    return {
        dialCode: selectedDial,
        nationalNumber: typedDigits,
    };
};
exports.parsePhoneIdentity = parsePhoneIdentity;
const parseStoredPhone = (dialCode, nationalNumber) => {
    const country = countryForCallingCode(dialCode);
    if (country)
        return (0, libphonenumber_js_1.parsePhoneNumberFromString)(nationalNumber, country);
    if (dialCode)
        return (0, libphonenumber_js_1.parsePhoneNumberFromString)(`+${dialCode}${nationalNumber}`);
    return (0, libphonenumber_js_1.parsePhoneNumberFromString)(nationalNumber);
};
/**
 * Staff-facing phone text plus an E.164 tel value.
 * Display uses the numbering plan's national format, with the dial code in parentheses.
 */
const formatPhone = (dialCode, nationalNumber) => {
    const identity = (0, exports.parsePhoneIdentity)(dialCode, nationalNumber);
    if (!identity.nationalNumber) {
        return { display: '', tel: '' };
    }
    const parsed = parseStoredPhone(identity.dialCode, identity.nationalNumber);
    if (parsed?.isPossible() && parsed.countryCallingCode && parsed.nationalNumber) {
        return {
            display: `(+${parsed.countryCallingCode}) ${parsed.formatNational()}`,
            tel: parsed.number,
        };
    }
    if (!identity.dialCode) {
        return {
            display: identity.nationalNumber,
            tel: identity.nationalNumber,
        };
    }
    return {
        display: `(+${identity.dialCode}) ${identity.nationalNumber}`,
        tel: `+${identity.dialCode}${identity.nationalNumber}`,
    };
};
exports.formatPhone = formatPhone;
