'use client';

import { PageHeader } from '@/components/layout/page-header';
import { KPICard } from '@/components/dashboard/kpi-card';
import { MapContainer } from '@/components/maps/map-container';
import { RecentVisitsTable } from '@/components/dashboard/recent-visits-table';
import { RevenueChart } from '@/components/dashboard/revenue-chart';
import { ZoneCoverageCard } from '@/components/dashboard/zone-coverage-card';
import { mockKPIData, mockCenters } from '@/lib/mock-data';
import { formatCompactCurrency, formatCompactNumber } from '@/lib/format';
import { Users, DollarSign, MapPin, ClipboardList } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { MapMarker } from '@/components/maps/map-container';

export default function DashboardPage() {
  const centerMarkers: MapMarker[] = mockCenters.map((center) => ({
    id: center.id,
    lat: center.latitude,
    lng: center.longitude,
    type: 'center' as const,
    title: center.name,
    subtitle: `${center.taxpayerCount} contribuables`,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Vue d'ensemble du systeme fiscal geospatial"
      />

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total Contribuables"
          value={formatCompactNumber(mockKPIData.totalTaxpayers)}
          change={mockKPIData.taxpayerGrowth}
          changeLabel="vs mois dernier"
          icon={<Users className="h-6 w-6" />}
          iconClassName="bg-primary/10 text-primary"
        />
        <KPICard
          title="Revenus Fiscaux"
          value={formatCompactCurrency(mockKPIData.totalRevenue)}
          change={mockKPIData.revenueGrowth}
          changeLabel="vs mois dernier"
          icon={<DollarSign className="h-6 w-6" />}
          iconClassName="bg-success/10 text-success"
        />
        <KPICard
          title="Zones Actives"
          value={mockKPIData.activeZones}
          change={mockKPIData.zoneGrowth}
          changeLabel="nouvelles"
          icon={<MapPin className="h-6 w-6" />}
          iconClassName="bg-accent/10 text-accent"
        />
        <KPICard
          title="Visites en Attente"
          value={mockKPIData.pendingVisits}
          change={mockKPIData.visitGrowth}
          changeLabel="vs semaine derniere"
          icon={<ClipboardList className="h-6 w-6" />}
          iconClassName="bg-warning/10 text-warning"
        />
      </div>

      {/* Map Overview */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-semibold">Carte des Centres Fiscaux</CardTitle>
        </CardHeader>
        <CardContent>
          <MapContainer className="h-[400px]" markers={centerMarkers} />
        </CardContent>
      </Card>

      {/* Charts and Tables */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart />
        <ZoneCoverageCard />
      </div>

      {/* Recent Visits */}
      <RecentVisitsTable />
    </div>
  );
}
