// User & Auth Types
export type UserRole = 'ADMIN' | 'CENTER_MANAGER' | 'FIELD_AGENT';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  centerId?: string;
  avatar?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Taxpayer Types
export type TaxpayerType = 'INDIVIDUAL' | 'BUSINESS' | 'CORPORATION';
export type TaxpayerStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';

export interface Taxpayer {
  id: string;
  nif: string;
  name: string;
  type: TaxpayerType;
  status: TaxpayerStatus;
  email?: string;
  phone?: string;
  address?: string;
  zoneId: string;
  zoneName?: string;
  centerId: string;
  centerName?: string;
  latitude?: number;
  longitude?: number;
  totalRevenue: number;
  lastPaymentDate?: string;
  createdAt: string;
  updatedAt: string;
}

// Zone Types
export type ZoneLevel = 'REGION' | 'DISTRICT' | 'COMMUNE' | 'FOKONTANY';

export interface Zone {
  id: string;
  name: string;
  code: string;
  level: ZoneLevel;
  parentId?: string;
  parentName?: string;
  polygon?: GeoJSON.Polygon;
  centroid?: { lat: number; lng: number };
  taxpayerCount: number;
  totalRevenue: number;
  coverage: number;
  children?: Zone[];
  createdAt: string;
  updatedAt: string;
}

// Fiscal Center Types
export interface FiscalCenter {
  id: string;
  name: string;
  code: string;
  address: string;
  latitude: number;
  longitude: number;
  zoneId: string;
  zoneName: string;
  managerId?: string;
  managerName?: string;
  taxpayerCount: number;
  agentCount: number;
  totalRevenue: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Payment Types
export type PaymentStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';
export type PaymentMethod = 'CASH' | 'BANK_TRANSFER' | 'MOBILE_MONEY' | 'CHECK';

export interface Payment {
  id: string;
  reference: string;
  taxpayerId: string;
  taxpayerName: string;
  taxpayerNif: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  fiscalYear: string;
  centerId: string;
  centerName: string;
  collectedBy?: string;
  collectorName?: string;
  receiptNumber?: string;
  notes?: string;
  paidAt: string;
  createdAt: string;
  updatedAt: string;
}

// Field Visit Types
export type FieldVisitStatus = 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'PENDING_REVIEW' | 'APPROVED' | 'REJECTED';

export interface FieldVisit {
  id: string;
  agentId: string;
  agentName: string;
  taxpayerId: string;
  taxpayerName: string;
  taxpayerNif: string;
  status: FieldVisitStatus;
  scheduledDate: string;
  visitedAt?: string;
  latitude?: number;
  longitude?: number;
  gpsAccuracy?: number;
  photos?: string[];
  notes?: string;
  findings?: string;
  reviewedBy?: string;
  reviewerName?: string;
  reviewedAt?: string;
  reviewNotes?: string;
  createdAt: string;
  updatedAt: string;
}

// Fiscal Year Types
export interface FiscalYear {
  id: string;
  year: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
  isClosed: boolean;
  totalRevenue: number;
  targetRevenue: number;
  createdAt: string;
  updatedAt: string;
}

// Audit Log Types
export type AuditAction = 'CREATE' | 'UPDATE' | 'DELETE' | 'LOGIN' | 'LOGOUT' | 'EXPORT' | 'APPROVE' | 'REJECT' | 'READ' | 'IMPORT';

// Field Visit Status (alias for compatibility)
export type VisitStatus = FieldVisitStatus;

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  action: AuditAction;
  entityType: string;
  entityId: string;
  entityName?: string;
  previousData?: Record<string, unknown>;
  newData?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
}

// Analytics Types
export interface KPIData {
  totalTaxpayers: number;
  totalRevenue: number;
  activeZones: number;
  pendingVisits: number;
  taxpayerGrowth: number;
  revenueGrowth: number;
  zoneGrowth: number;
  visitGrowth: number;
}

export interface RevenueByZone {
  zoneId: string;
  zoneName: string;
  revenue: number;
  taxpayerCount: number;
}

export interface PaymentTrend {
  date: string;
  amount: number;
  count: number;
}

export interface CenterPerformance {
  centerId: string;
  centerName: string;
  revenue: number;
  taxpayerCount: number;
  visitCount: number;
  collectionRate: number;
}

// API Types
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiError {
  message: string;
  code: string;
  details?: Record<string, string[]>;
}

// Filter Types
export interface TaxpayerFilters {
  search?: string;
  zoneId?: string;
  centerId?: string;
  type?: TaxpayerType;
  status?: TaxpayerStatus;
  page?: number;
  pageSize?: number;
}

export interface PaymentFilters {
  search?: string;
  taxpayerId?: string;
  centerId?: string;
  fiscalYear?: string;
  status?: PaymentStatus;
  startDate?: string;
  endDate?: string;
  page?: number;
  pageSize?: number;
}

export interface FieldVisitFilters {
  search?: string;
  agentId?: string;
  status?: FieldVisitStatus;
  startDate?: string;
  endDate?: string;
  page?: number;
  pageSize?: number;
}

// Map Types
export interface MapMarker {
  id: string;
  lat: number;
  lng: number;
  type: 'taxpayer' | 'center' | 'visit';
  title: string;
  subtitle?: string;
  data?: Record<string, unknown>;
}

export interface MapPolygon {
  id: string;
  coordinates: [number, number][];
  color: string;
  fillColor: string;
  name: string;
  data?: Record<string, unknown>;
}
