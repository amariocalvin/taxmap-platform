'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { ChevronRight, ChevronDown, MapPin, Folder, FolderOpen } from 'lucide-react';
import { formatCompactNumber } from '@/lib/format';
import type { Zone } from '@/types';

interface ZoneTreeProps {
  zones: Zone[];
  selectedZoneId?: string;
  onSelectZone: (zone: Zone) => void;
}

interface ZoneNodeProps {
  zone: Zone;
  level: number;
  selectedZoneId?: string;
  onSelectZone: (zone: Zone) => void;
}

function ZoneNode({ zone, level, selectedZoneId, onSelectZone }: ZoneNodeProps) {
  const [isExpanded, setIsExpanded] = useState(level === 0);
  const hasChildren = zone.children && zone.children.length > 0;
  const isSelected = zone.id === selectedZoneId;

  const levelColors: Record<string, string> = {
    REGION: 'bg-chart-1 text-white',
    DISTRICT: 'bg-chart-2 text-white',
    COMMUNE: 'bg-chart-3 text-white',
    FOKONTANY: 'bg-chart-4 text-foreground',
  };

  return (
    <div>
      <button
        className={cn(
          'flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-accent/50',
          isSelected && 'bg-primary/10 text-primary'
        )}
        style={{ paddingLeft: `${level * 16 + 8}px` }}
        onClick={() => {
          onSelectZone(zone);
          if (hasChildren) {
            setIsExpanded(!isExpanded);
          }
        }}
      >
        {hasChildren ? (
          <span className="flex h-4 w-4 items-center justify-center">
            {isExpanded ? (
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            )}
          </span>
        ) : (
          <span className="w-4" />
        )}
        
        {hasChildren ? (
          isExpanded ? (
            <FolderOpen className="h-4 w-4 text-muted-foreground" />
          ) : (
            <Folder className="h-4 w-4 text-muted-foreground" />
          )
        ) : (
          <MapPin className="h-4 w-4 text-muted-foreground" />
        )}

        <span className="flex-1 truncate text-sm font-medium">{zone.name}</span>

        <Badge variant="secondary" className={cn('text-xs', levelColors[zone.level])}>
          {zone.level[0]}
        </Badge>

        <span className="text-xs text-muted-foreground">
          {formatCompactNumber(zone.taxpayerCount)}
        </span>
      </button>

      {hasChildren && isExpanded && (
        <div>
          {zone.children!.map((child) => (
            <ZoneNode
              key={child.id}
              zone={child}
              level={level + 1}
              selectedZoneId={selectedZoneId}
              onSelectZone={onSelectZone}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function ZoneTree({ zones, selectedZoneId, onSelectZone }: ZoneTreeProps) {
  return (
    <ScrollArea className="h-[500px]">
      <div className="space-y-1 pr-4">
        {zones.map((zone) => (
          <ZoneNode
            key={zone.id}
            zone={zone}
            level={0}
            selectedZoneId={selectedZoneId}
            onSelectZone={onSelectZone}
          />
        ))}
      </div>
    </ScrollArea>
  );
}
