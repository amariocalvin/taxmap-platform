'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { mockZones } from '@/lib/mock-data';
import { formatCompactNumber } from '@/lib/format';
import { MapPin } from 'lucide-react';

export function ZoneCoverageCard() {
  const zones = mockZones.slice(0, 5);

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold">Couverture par Zone</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {zones.map((zone) => (
            <div key={zone.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{zone.name}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-muted-foreground">
                    {formatCompactNumber(zone.taxpayerCount)} contribuables
                  </span>
                  <span className="font-semibold text-primary">{zone.coverage}%</span>
                </div>
              </div>
              <Progress value={zone.coverage} className="h-2" />
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
          <span className="text-sm text-muted-foreground">Couverture moyenne</span>
          <span className="text-lg font-semibold text-primary">
            {Math.round(zones.reduce((acc, z) => acc + z.coverage, 0) / zones.length)}%
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
