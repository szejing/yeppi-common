import { UserRoles } from '../enum/user-role';
type TranslateFn = (key: string) => string;
export declare const MerchantRoles: readonly [UserRoles.MERCHANT_ADMIN, UserRoles.MERCHANT_STAFF];
export declare const roleLabel: (role: UserRoles, t?: TranslateFn) => string;
export declare const roleOptions: (t?: TranslateFn) => {
    label: string;
    value: UserRoles.MERCHANT_ADMIN | UserRoles.MERCHANT_STAFF;
}[];
export {};
//# sourceMappingURL=user-roles.d.ts.map