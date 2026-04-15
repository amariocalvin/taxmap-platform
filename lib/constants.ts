import type { UserRole } from "@/types";

export const APP_NAME = "TaxMap";
export const APP_DESCRIPTION = "Geospatial Fiscal Management System";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

export const DATE_FORMAT = "dd/MM/yyyy";
export const DATE_TIME_FORMAT = "dd/MM/yyyy HH:mm";
export const TIME_FORMAT = "HH:mm";

export const CURRENCY = {
  code: "XOF",
  symbol: "FCFA",
  locale: "fr-FR",
};

export const MAP_CONFIG = {
  defaultCenter: [6.3654, 2.4183] as [number, number], // Cotonou, Benin
  defaultZoom: 12,
  minZoom: 5,
  maxZoom: 18,
  tileUrl: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
};

export const ROLE_LABELS: Record<UserRole, string> = {
  ADMIN: "Administrator",
  CENTER_MANAGER: "Center Manager",
  FIELD_AGENT: "Field Agent",
};

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  ADMIN: [
    "users.read",
    "users.create",
    "users.update",
    "users.delete",
    "taxpayers.read",
    "taxpayers.create",
    "taxpayers.update",
    "taxpayers.delete",
    "payments.read",
    "payments.create",
    "payments.update",
    "payments.refund",
    "zones.read",
    "zones.create",
    "zones.update",
    "zones.delete",
    "centers.read",
    "centers.create",
    "centers.update",
    "centers.delete",
    "field-visits.read",
    "field-visits.create",
    "field-visits.update",
    "field-visits.delete",
    "audit.read",
    "analytics.read",
    "settings.read",
    "settings.update",
  ],
  CENTER_MANAGER: [
    "users.read",
    "taxpayers.read",
    "taxpayers.create",
    "taxpayers.update",
    "payments.read",
    "payments.create",
    "zones.read",
    "field-visits.read",
    "field-visits.create",
    "field-visits.update",
    "audit.read",
    "analytics.read",
  ],
  FIELD_AGENT: [
    "taxpayers.read",
    "taxpayers.create",
    "taxpayers.update",
    "payments.read",
    "payments.create",
    "zones.read",
    "field-visits.read",
    "field-visits.update",
  ],
};

export const NAV_ITEMS = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: "LayoutDashboard",
    roles: ["ADMIN", "CENTER_MANAGER", "FIELD_AGENT"] as UserRole[],
  },
  {
    title: "Taxpayers",
    href: "/taxpayers",
    icon: "Users",
    roles: ["ADMIN", "CENTER_MANAGER", "FIELD_AGENT"] as UserRole[],
  },
  {
    title: "Zones",
    href: "/zones",
    icon: "Map",
    roles: ["ADMIN", "CENTER_MANAGER", "FIELD_AGENT"] as UserRole[],
  },
  {
    title: "Centers",
    href: "/centers",
    icon: "Building2",
    roles: ["ADMIN", "CENTER_MANAGER"] as UserRole[],
  },
  {
    title: "Payments",
    href: "/payments",
    icon: "CreditCard",
    roles: ["ADMIN", "CENTER_MANAGER", "FIELD_AGENT"] as UserRole[],
  },
  {
    title: "Field Visits",
    href: "/field-visits",
    icon: "MapPin",
    roles: ["ADMIN", "CENTER_MANAGER", "FIELD_AGENT"] as UserRole[],
  },
  {
    title: "Users",
    href: "/users",
    icon: "UserCog",
    roles: ["ADMIN"] as UserRole[],
  },
  {
    title: "Audit Log",
    href: "/audit",
    icon: "FileText",
    roles: ["ADMIN", "CENTER_MANAGER"] as UserRole[],
  },
  {
    title: "Analytics",
    href: "/analytics",
    icon: "BarChart3",
    roles: ["ADMIN", "CENTER_MANAGER"] as UserRole[],
  },
];

export const TAXPAYER_STATUS = {
  ACTIVE: { label: "Active", color: "default" },
  INACTIVE: { label: "Inactive", color: "secondary" },
  SUSPENDED: { label: "Suspended", color: "destructive" },
  PENDING: { label: "Pending", color: "outline" },
} as const;

export const PAYMENT_STATUS = {
  COMPLETED: { label: "Completed", color: "default" },
  PENDING: { label: "Pending", color: "secondary" },
  FAILED: { label: "Failed", color: "destructive" },
  REFUNDED: { label: "Refunded", color: "outline" },
} as const;

export const VISIT_STATUS = {
  SCHEDULED: { label: "Scheduled", color: "secondary" },
  IN_PROGRESS: { label: "In Progress", color: "outline" },
  COMPLETED: { label: "Completed", color: "default" },
  CANCELLED: { label: "Cancelled", color: "destructive" },
} as const;

export const PAYMENT_METHODS = {
  CASH: { label: "Cash", icon: "Banknote" },
  MOBILE_MONEY: { label: "Mobile Money", icon: "Smartphone" },
  BANK_TRANSFER: { label: "Bank Transfer", icon: "Building" },
  CHECK: { label: "Check", icon: "FileCheck" },
} as const;

export const PROPERTY_TYPES = {
  RESIDENTIAL: { label: "Residential", icon: "Home" },
  COMMERCIAL: { label: "Commercial", icon: "Store" },
  INDUSTRIAL: { label: "Industrial", icon: "Factory" },
  AGRICULTURAL: { label: "Agricultural", icon: "Tractor" },
  MIXED: { label: "Mixed Use", icon: "Building2" },
} as const;

export const ZONE_TYPES = {
  REGION: { label: "Region", level: 1 },
  DEPARTMENT: { label: "Department", level: 2 },
  COMMUNE: { label: "Commune", level: 3 },
  ARRONDISSEMENT: { label: "Arrondissement", level: 4 },
  QUARTER: { label: "Quarter", level: 5 },
} as const;
