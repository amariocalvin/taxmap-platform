'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { ZoneTree } from '@/components/zones/zone-tree';
import { MapContainer } from '@/components/maps/map-container';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockZones } from '@/lib/mock-data';
import { formatCompactNumber, formatCompactCurrency, zoneLevelLabels } from '@/lib/format';
import { Plus, Pencil, Trash2, Users, DollarSign, Percent, Layers } from 'lucide-react';
import type { Zone } from '@/types';

export default function ZonesPage() {
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Zones GIS"
        description="Gestion des zones administratives et polygones geographiques"
        breadcrumbs={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Zones GIS' },
        ]}
        actions={
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Nouvelle Zone
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Zone Tree */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Layers className="h-5 w-5" />
              Hierarchie des Zones
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ZoneTree
              zones={mockZones}
              selectedZoneId={selectedZone?.id}
              onSelectZone={setSelectedZone}
            />
          </CardContent>
        </Card>

        {/* Map & Details */}
        <div className="space-y-6 lg:col-span-2">
          {/* Map */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Carte des Zones</CardTitle>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Pencil className="mr-2 h-4 w-4" />
                    Dessiner
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <MapContainer className="h-[400px]" showLayers />
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="outline" className="gap-1">
                  <span className="h-2 w-2 rounded-full bg-chart-1" />
                  Region
                </Badge>
                <Badge variant="outline" className="gap-1">
                  <span className="h-2 w-2 rounded-full bg-chart-2" />
                  District
                </Badge>
                <Badge variant="outline" className="gap-1">
                  <span className="h-2 w-2 rounded-full bg-chart-3" />
                  Commune
                </Badge>
                <Badge variant="outline" className="gap-1">
                  <span className="h-2 w-2 rounded-full bg-chart-4" />
                  Fokontany
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Selected Zone Details */}
          {selectedZone ? (
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">{selectedZone.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {zoneLevelLabels[selectedZone.level]} - Code: {selectedZone.code}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Pencil className="mr-2 h-4 w-4" />
                      Modifier
                    </Button>
                    <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Supprimer
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-lg bg-muted/50 p-4 text-center">
                    <Users className="mx-auto h-6 w-6 text-primary" />
                    <p className="mt-2 text-2xl font-bold">{formatCompactNumber(selectedZone.taxpayerCount)}</p>
                    <p className="text-sm text-muted-foreground">Contribuables</p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-4 text-center">
                    <DollarSign className="mx-auto h-6 w-6 text-success" />
                    <p className="mt-2 text-2xl font-bold">{formatCompactCurrency(selectedZone.totalRevenue)}</p>
                    <p className="text-sm text-muted-foreground">Revenus</p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-4 text-center">
                    <Percent className="mx-auto h-6 w-6 text-accent" />
                    <p className="mt-2 text-2xl font-bold">{selectedZone.coverage}%</p>
                    <p className="text-sm text-muted-foreground">Couverture</p>
                  </div>
                </div>
                {selectedZone.parentName && (
                  <p className="mt-4 text-sm text-muted-foreground">
                    Zone parente: <span className="font-medium text-foreground">{selectedZone.parentName}</span>
                  </p>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="flex h-40 items-center justify-center text-muted-foreground">
                Selectionnez une zone pour voir ses details
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
