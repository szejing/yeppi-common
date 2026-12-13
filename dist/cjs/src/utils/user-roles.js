"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roleOptions = exports.roleLabel = exports.MerchantRoles = void 0;
const user_role_1 = require("../enum/user-role");
const roleLabels = {
    [user_role_1.UserRoles.SUPER_ADMIN]: 'Power Admin',
    [user_role_1.UserRoles.SUPER_STAFF]: 'Power Staff',
    [user_role_1.UserRoles.MERCHANT_ADMIN]: 'Admin',
    [user_role_1.UserRoles.MERCHANT_STAFF]: 'Staff',
};
exports.MerchantRoles = [user_role_1.UserRoles.MERCHANT_ADMIN, user_role_1.UserRoles.MERCHANT_STAFF];
const roleLabel = (role, t) => {
    const label = roleLabels[role] || String(role);
    return t ? t(label) : label;
};
exports.roleLabel = roleLabel;
const roleOptions = (t) => exports.MerchantRoles.map((role) => ({ label: (0, exports.roleLabel)(role, t), value: role }));
exports.roleOptions = roleOptions;
