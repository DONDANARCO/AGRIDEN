/** Agriden platform roles (brief §5). */
export type AgridenInternalRole = "agriden_super_admin" | "agriden_support";

export type FarmRole =
  | "farm_owner"
  | "farm_manager"
  | "farm_worker"
  | "agronomist";

export type UserRole =
  | AgridenInternalRole
  | FarmRole
  /** Cross-cutting read-only auditors if needed later */
  | "viewer";

/** Tenant discriminator (brief §4). */
export type TenantType = "agriden_platform" | "farm";

export interface Tenant {
  id: string;
  type: TenantType;
  slug: string;
  name: string;
  farmOsOrgId?: string;
  suspended: boolean;
  storageQuotaMb?: number;
}

/** FarmOS record usage (brief §8) — identifiers for routing to Core. */
export type FarmOsRecordKind =
  | "asset"
  | "log"
  | "quantity"
  | "plan"
  | "term"
  | "organization"
  | "data_stream";

export interface ApiErrorBody {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}
