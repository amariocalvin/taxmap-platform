'use client';

import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

type StatusType = 
  | 'ACTIVE' | 'INACTIVE' | 'SUSPENDED'
  | 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED'
  | 'SCHEDULED' | 'IN_PROGRESS' | 'PENDING_REVIEW' | 'APPROVED' | 'REJECTED';

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

const statusConfig: Record<StatusType, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline'; className?: string }> = {
  ACTIVE: { label: 'Actif', variant: 'default', className: 'bg-success text-success-foreground hover:bg-success/90' },
  INACTIVE: { label: 'Inactif', variant: 'secondary' },
  SUSPENDED: { label: 'Suspendu', variant: 'destructive' },
  PENDING: { label: 'En attente', variant: 'outline', className: 'border-warning text-warning bg-warning/10' },
  COMPLETED: { label: 'Termine', variant: 'default', className: 'bg-success text-success-foreground hover:bg-success/90' },
  FAILED: { label: 'Echoue', variant: 'destructive' },
  REFUNDED: { label: 'Rembourse', variant: 'outline' },
  SCHEDULED: { label: 'Planifie', variant: 'outline', className: 'border-primary text-primary bg-primary/10' },
  IN_PROGRESS: { label: 'En cours', variant: 'default', className: 'bg-primary text-primary-foreground' },
  PENDING_REVIEW: { label: 'En revision', variant: 'outline', className: 'border-warning text-warning bg-warning/10' },
  APPROVED: { label: 'Approuve', variant: 'default', className: 'bg-success text-success-foreground hover:bg-success/90' },
  REJECTED: { label: 'Rejete', variant: 'destructive' },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status] || { label: status, variant: 'secondary' as const };

  return (
    <Badge
      variant={config.variant}
      className={cn(config.className, className)}
    >
      {config.label}
    </Badge>
  );
}
