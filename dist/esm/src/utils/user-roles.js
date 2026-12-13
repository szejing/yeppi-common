import { UserRoles } from '../enum/user-role';
const roleLabels = {
    [UserRoles.SUPER_ADMIN]: 'Power Admin',
    [UserRoles.SUPER_STAFF]: 'Power Staff',
    [UserRoles.MERCHANT_ADMIN]: 'Admin',
    [UserRoles.MERCHANT_STAFF]: 'Staff',
};
export const MerchantRoles = [UserRoles.MERCHANT_ADMIN, UserRoles.MERCHANT_STAFF];
export const roleLabel = (role, t) => {
    const label = roleLabels[role] || String(role);
    return t ? t(label) : label;
};
export const roleOptions = (t) => MerchantRoles.map((role) => ({ label: roleLabel(role, t), value: role }));
