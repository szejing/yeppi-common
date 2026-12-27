import {
	getCountries,
	getCountryCallingCode,
	parsePhoneNumberFromString,
	type CountryCode,
} from 'libphonenumber-js';

export type PhoneIdentity = {
	dialCode: string;
	nationalNumber: string;
};

export type FormattedPhone = {
	display: string;
	tel: string;
};

const PREFERRED_COUNTRY_FOR_CALLING_CODE: Record<string, CountryCode> = {
	'1': 'US',
	'7': 'RU',
	'44': 'GB',
	'61': 'AU',
};

const digitsOnly = (value?: string | null): string => String(value ?? '').replace(/\D/g, '');

const countryForCallingCode = (callingCode: string): CountryCode | undefined => {
	const preferred = PREFERRED_COUNTRY_FOR_CALLING_CODE[callingCode];
	if (preferred) return preferred;
	return getCountries().find((country) => getCountryCallingCode(country) === callingCode);
};

/**
 * One pass of the industry numbering plan.
 * A possible number supplies the dial code and national number to store.
 * An impossible number keeps the selected dial code and the typed digits.
 */
export const parsePhoneIdentity = (
	dialCode?: string | null,
	nationalNumber?: string | null,
): PhoneIdentity => {
	const selectedDial = digitsOnly(dialCode);
	const typedDigits = digitsOnly(nationalNumber);
	const raw = String(nationalNumber ?? '').trim();
	const country = countryForCallingCode(selectedDial);
	const parsed = raw
		? country
			? parsePhoneNumberFromString(raw, country)
			: parsePhoneNumberFromString(raw)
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

const parseStoredPhone = (dialCode: string, nationalNumber: string) => {
	const country = countryForCallingCode(dialCode);
	if (country) return parsePhoneNumberFromString(nationalNumber, country);
	if (dialCode) return parsePhoneNumberFromString(`+${dialCode}${nationalNumber}`);
	return parsePhoneNumberFromString(nationalNumber);
};

/**
 * Staff-facing phone text plus an E.164 tel value.
 * Display uses the numbering plan's national format, with the dial code in parentheses.
 */
export const formatPhone = (
	dialCode?: string | null,
	nationalNumber?: string | null,
): FormattedPhone => {
	const identity = parsePhoneIdentity(dialCode, nationalNumber);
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
