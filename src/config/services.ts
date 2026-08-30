import type { IconName } from "@/components/icons/Icon";

/** Service catalog. Copy lives in messages/*.json under `services.catalog.<slug>`. */
export const serviceSlugs = [
  "company-registration",
  "monthly-bookkeeping",
  "tax-filing",
  "financial-statements",
  "payroll-social-security",
  "audit-coordination",
  "accounting-system-setup",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export const serviceIcons: Record<ServiceSlug, IconName> = {
  "company-registration": "building",
  "monthly-bookkeeping": "ledger",
  "tax-filing": "receipt",
  "financial-statements": "chart",
  "payroll-social-security": "users",
  "audit-coordination": "search",
  "accounting-system-setup": "settings",
};
