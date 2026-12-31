import { describe, expect, test } from 'bun:test';
import {
	AdminReceiveEmailUpdate,
	BookingFormFieldType,
	BookingTimeMode,
	CatalogueEnquiryStatus,
	CatalogueErrorCode,
	EMAIL,
	getCatalogueErrorCode,
	NotificationType,
	PRODUCT,
	ProductType,
	resolveCatalogueMode,
} from '../index.cjs';

describe('Catalogue booking shared contract', () => {
	test('exposes the canonical wire values', () => {
		expect({ ...BookingTimeMode }).toEqual({
			FixedDuration: 'FIXED_DURATION',
			FlexibleDuration: 'FLEXIBLE_DURATION',
			FixedSession: 'FIXED_SESSION',
		});
		expect(Object.values(CatalogueEnquiryStatus)).toEqual(['pending', 'confirmed', 'declined', 'cancelled']);
		expect(Object.values(BookingFormFieldType)).toEqual([
			'short_text',
			'long_text',
			'whole_number',
			'yes_no',
			'single_choice',
			'multi_choice',
		]);
		expect(PRODUCT.CATALOGUE_MODE).toBe('CatalogueMode');
		expect(EMAIL.CATALOGUE_ENQUIRY).toBe('SendCatalogueEnquiry');
		expect(AdminReceiveEmailUpdate.NEW_ENQUIRY).toBe('NEW_ENQUIRY');
		expect(NotificationType.NEW_ENQUIRY).toBe('new_enquiry');
	});

	test('defaults off and enables on either merchant or item setting', () => {
		const resolve = (merchantEnabled: boolean, itemEnabled: boolean, productType: string = ProductType.ITEM) =>
			resolveCatalogueMode({ merchantEnabled, itemEnabled, productType });
		expect(resolve(false, false)).toBe(false);
		expect(resolve(true, false)).toBe(true);
		expect(resolve(false, true, ProductType.SERVICE)).toBe(true);
		expect(resolve(true, true, ProductType.EVENT)).toBe(false);
		expect(resolveCatalogueMode({ productType: ProductType.ITEM })).toBe(false);
	});

	test('reads the catalogue error code from response metadata', () => {
		const error = { data: { error: { code: 409, statusCode: 409, message: 'x', metadata: { error_code: 'FORM_SCHEMA_STALE' } } } };
		expect(getCatalogueErrorCode(error)).toBe(CatalogueErrorCode.FORM_SCHEMA_STALE);
		expect(getCatalogueErrorCode(new Error('x'))).toBeNull();
	});
});
