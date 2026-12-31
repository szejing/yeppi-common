import { CatalogueErrorCode } from '../enum/catalogue-booking';
import { ProductType } from '../enum/product-type';
import { getErrorResponse } from './error-response';

export function isCatalogueEligibleType(productType?: string | null): boolean {
	return productType === ProductType.ITEM || productType === ProductType.SERVICE;
}

/** Merchant On wins over item Off; event products are never catalogue items. */
export function resolveCatalogueMode(input: {
	merchantEnabled?: boolean | null;
	itemEnabled?: boolean | null;
	productType?: string | null;
}): boolean {
	return isCatalogueEligibleType(input.productType) && (input.merchantEnabled === true || input.itemEnabled === true);
}

export function getCatalogueErrorCode(error: unknown): CatalogueErrorCode | null {
	const code = getErrorResponse(error)?.metadata?.error_code;
	return (Object.values(CatalogueErrorCode) as unknown[]).includes(code) ? (code as CatalogueErrorCode) : null;
}
