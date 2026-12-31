import { CatalogueErrorCode } from '../enum/catalogue-booking';
export declare function isCatalogueEligibleType(productType?: string | null): boolean;
/** Merchant On wins over item Off; event products are never catalogue items. */
export declare function resolveCatalogueMode(input: {
    merchantEnabled?: boolean | null;
    itemEnabled?: boolean | null;
    productType?: string | null;
}): boolean;
export declare function getCatalogueErrorCode(error: unknown): CatalogueErrorCode | null;
//# sourceMappingURL=catalogue-booking.d.ts.map