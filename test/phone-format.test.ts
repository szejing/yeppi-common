import { describe, expect, it } from 'bun:test';
import { formatPhone } from '../src/utils/phone-identity';

describe('formatPhone', () => {
	it('shows a Malaysian stored pair as country code plus national format', () => {
		expect(formatPhone('60', '174386547')).toEqual({
			display: '(+60) 017-438 6547',
			tel: '+60174386547',
		});
	});

	it('formats a typed Malaysian trunk number the same way as the stored pair', () => {
		expect(formatPhone('+60', '0174386547')).toEqual({
			display: '(+60) 017-438 6547',
			tel: '+60174386547',
		});
	});

	it('keeps Singapore national grouping without inventing a trunk prefix', () => {
		expect(formatPhone('65', '91234567')).toEqual({
			display: '(+65) 9123 4567',
			tel: '+6591234567',
		});
	});

	it('keeps an Italian leading 0 because the plan treats it as part of the number', () => {
		expect(formatPhone('39', '0612345678')).toEqual({
			display: '(+39) 06 1234 5678',
			tel: '+390612345678',
		});
	});

	it('falls back to the stored digits when the plan cannot format the number', () => {
		expect(formatPhone('65', '01234567')).toEqual({
			display: '(+65) 01234567',
			tel: '+6501234567',
		});
	});

	it('returns an empty display when the phone number is missing', () => {
		expect(formatPhone('60', '')).toEqual({
			display: '',
			tel: '',
		});
	});

	it('shows the national number alone when the dial code is missing', () => {
		expect(formatPhone('', '174386547')).toEqual({
			display: '174386547',
			tel: '174386547',
		});
	});
});
