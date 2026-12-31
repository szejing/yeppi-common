import { CatalogueErrorCode } from '../enum/catalogue-booking';
import { ProductType } from '../enum/product-type';
import { getErrorResponse } from './error-response';
export function isCatalogueEligibleType(productType) {
    return productType === ProductType.ITEM || productType === ProductType.SERVICE;
}
/** Merchant On wins over item Off; event products are never catalogue items. */
export function resolveCatalogueMode(input) {
    return isCatalogueEligibleType(input.productType) && (input.merchantEnabled === true || input.itemEnabled === true);
}
export function getCatalogueErrorCode(error) {
    const code = getErrorResponse(error)?.metadata?.error_code;
    return Object.values(CatalogueErrorCode).includes(code) ? code : null;
}
