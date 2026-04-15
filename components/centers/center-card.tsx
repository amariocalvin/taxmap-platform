'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatCompactCurrency, formatCompactNumber } from '@/lib/format';
import { Building2, Users, Briefcase, DollarSign, MapPin, Edit, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { FiscalCenter } from '@/types';

interface CenterCardProps {
  center: FiscalCenter;
  isSelected?: boolean;
  onClick?: () => void;
  viewMode?: 'grid' | 'list';
}

export function CenterCard({ center, isSelected, onClick, viewMode = 'grid' }: CenterCardProps) {
  if (viewMode === 'list') {
    return (
      <Card
        className={cn(
          'cursor-pointer transition-all hover:shadow-md',
          isSelected && 'ring-2 ring-primary'
        )}
        onClick={onClick}
      >
        <CardContent className="flex items-center gap-4 p-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <Building2 className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold">{center.name}</h3>
              <Badge variant={center.isActive ? 'default' : 'secondary'}>
                {center.isActive ? 'Actif' : 'Inactif'}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{center.address}</p>
          </div>
          <div className="hidden gap-6 text-sm sm:flex">
            <div className="text-center">
              <p className="font-semibold">{formatCompactNumber(center.taxpayerCount)}</p>
              <p className="text-xs text-muted-foreground">Contribuables</p>
            </div>
            <div className="text-center">
              <p className="font-semibold">{center.agentCount}</p>
              <p className="text-xs text-muted-foreground">Agents</p>
            </div>
            <div className="text-center">
              <p className="font-semibold">{formatCompactCurrency(center.totalRevenue)}</p>
              <p className="text-xs text-muted-foreground">Revenus</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon">
              <Edit className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      className={cn(
        'cursor-pointer transition-all hover:shadow-md',
        isSelected && 'ring-2 ring-primary'
      )}
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Building2 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-base">{center.name}</CardTitle>
              <p className="text-xs text-muted-foreground">{center.code}</p>
            </div>
          </div>
          <Badge variant={center.isActive ? 'default' : 'secondary'}>
            {center.isActive ? 'Actif' : 'Inactif'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-start gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
          <span className="line-clamp-2">{center.address}</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-muted/50 p-2 text-center">
            <Users className="mx-auto h-4 w-4 text-primary" />
            <p className="mt-1 text-sm font-semibold">{formatCompactNumber(center.taxpayerCount)}</p>
            <p className="text-[10px] text-muted-foreground">Contribuables</p>
          </div>
          <div className="rounded-lg bg-muted/50 p-2 text-center">
            <Briefcase className="mx-auto h-4 w-4 text-primary" />
            <p className="mt-1 text-sm font-semibold">{center.agentCount}</p>
            <p className="text-[10px] text-muted-foreground">Agents</p>
          </div>
          <div className="rounded-lg bg-muted/50 p-2 text-center">
            <DollarSign className="mx-auto h-4 w-4 text-primary" />
            <p className="mt-1 text-sm font-semibold">{formatCompactCurrency(center.totalRevenue)}</p>
            <p className="text-[10px] text-muted-foreground">Revenus</p>
          </div>
        </div>

        {center.managerName && (
          <p className="text-xs text-muted-foreground">
            Manager: <span className="font-medium text-foreground">{center.managerName}</span>
          </p>
        )}
      </CardContent>
    </Card>
  );
}
