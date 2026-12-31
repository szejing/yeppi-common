"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isCatalogueEligibleType = isCatalogueEligibleType;
exports.resolveCatalogueMode = resolveCatalogueMode;
exports.getCatalogueErrorCode = getCatalogueErrorCode;
const catalogue_booking_1 = require("../enum/catalogue-booking");
const product_type_1 = require("../enum/product-type");
const error_response_1 = require("./error-response");
function isCatalogueEligibleType(productType) {
    return productType === product_type_1.ProductType.ITEM || productType === product_type_1.ProductType.SERVICE;
}
/** Merchant On wins over item Off; event products are never catalogue items. */
function resolveCatalogueMode(input) {
    return isCatalogueEligibleType(input.productType) && (input.merchantEnabled === true || input.itemEnabled === true);
}
function getCatalogueErrorCode(error) {
    const code = (0, error_response_1.getErrorResponse)(error)?.metadata?.error_code;
    return Object.values(catalogue_booking_1.CatalogueErrorCode).includes(code) ? code : null;
}
