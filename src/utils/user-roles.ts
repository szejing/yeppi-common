import { UserRoles } from '../enum/user-role';

type TranslateFn = (key: string) => string;

const roleLabels: Record<string, string> = {
	[UserRoles.SUPER_ADMIN]: 'Power Admin',
	[UserRoles.SUPER_STAFF]: 'Power Staff',
	[UserRoles.MERCHANT_ADMIN]: 'Admin',
	[UserRoles.MERCHANT_STAFF]: 'Staff',
};
export const MerchantRoles = [UserRoles.MERCHANT_ADMIN, UserRoles.MERCHANT_STAFF] as const;

export const roleLabel = (role: UserRoles, t?: TranslateFn): string => {
	const label = roleLabels[role] || String(role);
	return t ? t(label) : label;
};

export const roleOptions = (t?: TranslateFn) => MerchantRoles.map((role) => ({ label: roleLabel(role, t), value: role }));
