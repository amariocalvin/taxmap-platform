'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { MapContainer } from '@/components/maps/map-container';
import { CenterCard } from '@/components/centers/center-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockCenters } from '@/lib/mock-data';
import { Plus, Search, LayoutGrid, List } from 'lucide-react';
import type { FiscalCenter } from '@/types';
import type { MapMarker } from '@/components/maps/map-container';

export default function CentersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCenter, setSelectedCenter] = useState<FiscalCenter | null>(null);

  const filteredCenters = mockCenters.filter((center) =>
    center.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    center.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const centerMarkers: MapMarker[] = mockCenters.map((center) => ({
    id: center.id,
    lat: center.latitude,
    lng: center.longitude,
    type: 'center',
    title: center.name,
    subtitle: `${center.taxpayerCount} contribuables`,
  }));

  const handleMarkerClick = (marker: MapMarker) => {
    const center = mockCenters.find((c) => c.id === marker.id);
    if (center) {
      setSelectedCenter(center);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Centres Fiscaux"
        description="Gestion des centres fiscaux et leur couverture geographique"
        breadcrumbs={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Centres Fiscaux' },
        ]}
        actions={
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Nouveau Centre
          </Button>
        }
      />

      {/* Map */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Carte des Centres</CardTitle>
        </CardHeader>
        <CardContent>
          <MapContainer
            className="h-[350px]"
            markers={centerMarkers}
            onMarkerClick={handleMarkerClick}
          />
        </CardContent>
      </Card>

      {/* Toolbar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher un centre..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="icon"
            onClick={() => setViewMode('grid')}
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="icon"
            onClick={() => setViewMode('list')}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Centers Grid/List */}
      <div
        className={
          viewMode === 'grid'
            ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3'
            : 'space-y-4'
        }
      >
        {filteredCenters.map((center) => (
          <CenterCard
            key={center.id}
            center={center}
            isSelected={selectedCenter?.id === center.id}
            onClick={() => setSelectedCenter(center)}
            viewMode={viewMode}
          />
        ))}
      </div>

      {filteredCenters.length === 0 && (
        <div className="flex h-40 items-center justify-center rounded-lg border border-dashed text-muted-foreground">
          Aucun centre trouve
        </div>
      )}
    </div>
  );
}
