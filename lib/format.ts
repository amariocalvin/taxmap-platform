import { format, formatDistanceToNow, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';

// Currency formatting (MGA - Malagasy Ariary)
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('fr-MG', {
    style: 'currency',
    currency: 'MGA',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Compact currency for large numbers
export function formatCompactCurrency(amount: number): string {
  if (amount >= 1000000000000) {
    return `${(amount / 1000000000000).toFixed(1)}T MGA`;
  }
  if (amount >= 1000000000) {
    return `${(amount / 1000000000).toFixed(1)}Md MGA`;
  }
  if (amount >= 1000000) {
    return `${(amount / 1000000).toFixed(1)}M MGA`;
  }
  if (amount >= 1000) {
    return `${(amount / 1000).toFixed(1)}K MGA`;
  }
  return formatCurrency(amount);
}

// Number formatting
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('fr-MG').format(num);
}

// Compact number for large values
export function formatCompactNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return formatNumber(num);
}

// Percentage formatting
export function formatPercentage(value: number, decimals = 1): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(decimals)}%`;
}

// Date formatting
export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'dd MMM yyyy', { locale: fr });
}

export function formatDateTime(date: string | Date): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'dd MMM yyyy HH:mm', { locale: fr });
}

export function formatRelativeTime(date: string | Date): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return formatDistanceToNow(d, { addSuffix: true, locale: fr });
}

// Status label mapping
export const statusLabels = {
  // Taxpayer status
  ACTIVE: 'Actif',
  INACTIVE: 'Inactif',
  SUSPENDED: 'Suspendu',
  // Payment status
  PENDING: 'En attente',
  COMPLETED: 'Termine',
  FAILED: 'Echoue',
  REFUNDED: 'Rembourse',
  // Field visit status
  SCHEDULED: 'Planifie',
  IN_PROGRESS: 'En cours',
  PENDING_REVIEW: 'En revision',
  APPROVED: 'Approuve',
  REJECTED: 'Rejete',
} as const;

// Type label mapping
export const typeLabels = {
  INDIVIDUAL: 'Particulier',
  BUSINESS: 'Entreprise',
  CORPORATION: 'Societe',
} as const;

// Role label mapping
export const roleLabels = {
  ADMIN: 'Administrateur',
  CENTER_MANAGER: 'Gestionnaire de Centre',
  FIELD_AGENT: 'Agent Terrain',
} as const;

// Payment method labels
export const paymentMethodLabels = {
  CASH: 'Especes',
  BANK_TRANSFER: 'Virement',
  MOBILE_MONEY: 'Mobile Money',
  CHECK: 'Cheque',
} as const;

// Zone level labels
export const zoneLevelLabels = {
  REGION: 'Region',
  DISTRICT: 'District',
  COMMUNE: 'Commune',
  FOKONTANY: 'Fokontany',
} as const;

// Audit action labels
export const auditActionLabels = {
  CREATE: 'Creation',
  UPDATE: 'Modification',
  DELETE: 'Suppression',
  LOGIN: 'Connexion',
  LOGOUT: 'Deconnexion',
  EXPORT: 'Export',
  APPROVE: 'Approbation',
  REJECT: 'Rejet',
} as const;

// Helper functions for formatting
export function formatRole(role: string): string {
  return roleLabels[role as keyof typeof roleLabels] || role;
}

export function formatPaymentMethod(method: string): string {
  return paymentMethodLabels[method as keyof typeof paymentMethodLabels] || method;
}

export function formatStatus(status: string): string {
  return statusLabels[status as keyof typeof statusLabels] || status;
}

export function formatType(type: string): string {
  return typeLabels[type as keyof typeof typeLabels] || type;
}

export function formatZoneLevel(level: string): string {
  return zoneLevelLabels[level as keyof typeof zoneLevelLabels] || level;
}

export function formatAuditAction(action: string): string {
  return auditActionLabels[action as keyof typeof auditActionLabels] || action;
}
