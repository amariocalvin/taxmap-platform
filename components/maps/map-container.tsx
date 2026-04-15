'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { Map, Layers, ZoomIn, ZoomOut, Locate, Maximize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export interface MapMarker {
  id: string;
  lat?: number;
  lng?: number;
  position?: [number, number];
  type?: 'taxpayer' | 'center' | 'visit' | 'active';
  title: string;
  subtitle?: string;
  status?: string;
}

interface MapContainerProps {
  className?: string;
  height?: string;
  markers?: MapMarker[];
  showControls?: boolean;
  showLayers?: boolean;
  onMarkerClick?: (marker: MapMarker | string) => void;
  selectionMode?: boolean;
  onLocationSelect?: (lat: number, lng: number) => void;
}

export function MapContainer({
  className,
  height,
  markers = [],
  showControls = true,
  showLayers = true,
  onMarkerClick,
  selectionMode = false,
  onLocationSelect,
}: MapContainerProps) {
  const [zoom, setZoom] = useState(6);
  const [selectedMarker, setSelectedMarker] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Mock map interaction handlers
  const handleZoomIn = () => setZoom((z) => Math.min(z + 1, 18));
  const handleZoomOut = () => setZoom((z) => Math.max(z - 1, 1));
  const handleLocate = () => {
    // Would trigger geolocation in real implementation
  };

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (selectionMode && onLocationSelect) {
      // Mock coordinates based on click position
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const lat = -18.8792 + (y - 0.5) * 10;
      const lng = 47.5079 + (x - 0.5) * 10;
      onLocationSelect(lat, lng);
    }
  };

  const getMarkerColor = (type?: MapMarker['type']) => {
    switch (type) {
      case 'taxpayer':
        return 'bg-primary';
      case 'center':
        return 'bg-accent';
      case 'visit':
        return 'bg-warning';
      case 'active':
        return 'bg-success';
      default:
        return 'bg-primary';
    }
  };

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-lg border border-border bg-muted/30',
        isFullscreen && 'fixed inset-0 z-50 rounded-none',
        className
      )}
      style={height ? { height } : undefined}
    >
      {/* Map placeholder with gradient */}
      <div
        className="relative h-full w-full cursor-crosshair bg-gradient-to-br from-primary/5 via-accent/5 to-primary/10"
        onClick={handleMapClick}
      >
        {/* Grid overlay to simulate map */}
        <div className="absolute inset-0 opacity-20">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" className="text-border" />
          </svg>
        </div>

        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center gap-2 text-muted-foreground/50">
            <Map className="h-16 w-16" />
            <span className="text-sm font-medium">Madagascar - TaxMap GIS</span>
            <span className="text-xs">Zoom: {zoom}x</span>
          </div>
        </div>

        {/* Mock markers */}
        {markers.length > 0 && (
          <div className="absolute inset-0">
            {markers.slice(0, 10).map((marker, index) => {
              // Position markers in a scattered pattern for demo
              const top = 20 + (index * 7) % 60;
              const left = 15 + (index * 11) % 70;
              return (
                <button
                  key={marker.id}
                  className={cn(
                    'absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-lg transition-transform hover:scale-125',
                    getMarkerColor(marker.type),
                    selectedMarker === marker.id && 'ring-2 ring-primary ring-offset-2'
                  )}
                  style={{ top: `${top}%`, left: `${left}%` }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedMarker(marker.id);
                    onMarkerClick?.(marker.id);
                  }}
                >
                  <span className="text-xs font-bold text-primary-foreground">
                    {marker.title[0]}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Selection mode indicator */}
        {selectionMode && (
          <div className="absolute left-1/2 top-4 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-medium text-primary-foreground shadow-lg">
            Cliquez pour selectionner un emplacement
          </div>
        )}

        {/* Selected marker tooltip */}
        {selectedMarker && (
          <Card className="absolute bottom-4 left-4 w-64 p-3 shadow-lg">
            {(() => {
              const marker = markers.find((m) => m.id === selectedMarker);
              if (!marker) return null;
              return (
                <div className="space-y-1">
                  <p className="font-medium text-sm">{marker.title}</p>
                  {marker.subtitle && (
                    <p className="text-xs text-muted-foreground">{marker.subtitle}</p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    {marker.lat?.toFixed(4) || marker.position?.[0].toFixed(4)}, {marker.lng?.toFixed(4) || marker.position?.[1].toFixed(4)}
                  </p>
                </div>
              );
            })()}
          </Card>
        )}
      </div>

      {/* Map controls */}
      {showControls && (
        <div className="absolute right-4 top-4 flex flex-col gap-1">
          <Button
            variant="secondary"
            size="icon"
            className="h-8 w-8 shadow-md"
            onClick={handleZoomIn}
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="h-8 w-8 shadow-md"
            onClick={handleZoomOut}
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="h-8 w-8 shadow-md"
            onClick={handleLocate}
          >
            <Locate className="h-4 w-4" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="h-8 w-8 shadow-md"
            onClick={() => setIsFullscreen(!isFullscreen)}
          >
            <Maximize2 className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Layer controls */}
      {showLayers && (
        <div className="absolute bottom-4 right-4">
          <Button variant="secondary" size="sm" className="gap-2 shadow-md">
            <Layers className="h-4 w-4" />
            <span className="hidden sm:inline">Calques</span>
          </Button>
        </div>
      )}
    </div>
  );
}
