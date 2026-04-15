"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Map, MapPin, Save, ArrowLeft, Palette, Layers } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { MapContainer } from "@/components/maps/map-container";
import { mockZones } from "@/lib/mock-data";
import type { Zone, ZoneType } from "@/types";

interface ZoneFormProps {
  zone?: Zone;
  mode: "create" | "edit";
}

const zoneTypes: { value: ZoneType; label: string }[] = [
  { value: "REGION", label: "Region" },
  { value: "DEPARTMENT", label: "Department" },
  { value: "COMMUNE", label: "Commune" },
  { value: "ARRONDISSEMENT", label: "Arrondissement" },
  { value: "QUARTER", label: "Quarter" },
];

const colorOptions = [
  { value: "#3B82F6", label: "Blue" },
  { value: "#10B981", label: "Green" },
  { value: "#F59E0B", label: "Amber" },
  { value: "#EF4444", label: "Red" },
  { value: "#8B5CF6", label: "Purple" },
  { value: "#EC4899", label: "Pink" },
  { value: "#06B6D4", label: "Cyan" },
  { value: "#84CC16", label: "Lime" },
];

export function ZoneForm({ zone, mode }: ZoneFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedColor, setSelectedColor] = useState(zone?.color || "#3B82F6");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    router.push("/zones");
  };

  const parentZones = mockZones.filter((z) => z.id !== zone?.id);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Map className="h-5 w-5" />
                Zone Information
              </CardTitle>
              <CardDescription>Basic details about the geographic zone</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="code">Zone Code</Label>
                  <Input
                    id="code"
                    placeholder="ZN-001"
                    defaultValue={zone?.code}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">Zone Name</Label>
                  <Input
                    id="name"
                    placeholder="Downtown District"
                    defaultValue={zone?.name}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Brief description of the zone..."
                  defaultValue={zone?.description}
                  rows={3}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="type">Zone Type</Label>
                  <Select defaultValue={zone?.type || "COMMUNE"}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {zoneTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="parent">Parent Zone</Label>
                  <Select defaultValue={zone?.parentId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select parent zone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">None (Top Level)</SelectItem>
                      {parentZones.map((pz) => (
                        <SelectItem key={pz.id} value={pz.id}>
                          {pz.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch id="active" defaultChecked={zone?.isActive ?? true} />
                <Label htmlFor="active">Zone is active</Label>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Appearance
              </CardTitle>
              <CardDescription>Visual styling for the map display</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Zone Color</Label>
                <div className="flex flex-wrap gap-2">
                  {colorOptions.map((color) => (
                    <button
                      key={color.value}
                      type="button"
                      className={`h-8 w-8 rounded-full border-2 transition-all ${
                        selectedColor === color.value
                          ? "border-foreground scale-110"
                          : "border-transparent"
                      }`}
                      style={{ backgroundColor: color.value }}
                      onClick={() => setSelectedColor(color.value)}
                      title={color.label}
                    />
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="fillOpacity">Fill Opacity</Label>
                  <Input
                    id="fillOpacity"
                    type="number"
                    min="0"
                    max="1"
                    step="0.1"
                    defaultValue="0.3"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="strokeWidth">Border Width</Label>
                  <Input
                    id="strokeWidth"
                    type="number"
                    min="1"
                    max="10"
                    defaultValue="2"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Center Point
              </CardTitle>
              <CardDescription>Geographic center of the zone</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="centerLat">Center Latitude</Label>
                  <Input
                    id="centerLat"
                    type="number"
                    step="0.000001"
                    placeholder="6.3654"
                    defaultValue={zone?.center?.latitude}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="centerLng">Center Longitude</Label>
                  <Input
                    id="centerLng"
                    type="number"
                    step="0.000001"
                    placeholder="2.4183"
                    defaultValue={zone?.center?.longitude}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Layers className="h-5 w-5" />
                Zone Boundary
              </CardTitle>
              <CardDescription>
                Draw or edit the zone polygon on the map. Click to add points, double-click to finish.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <MapContainer
                height="500px"
                showControls
                showDrawTools
                onPolygonComplete={(coordinates) => {
                  // Handle polygon coordinates
                  console.log("Polygon coordinates:", coordinates);
                }}
              />
              <div className="mt-4 space-y-2">
                <Label htmlFor="geojson">GeoJSON (Optional)</Label>
                <Textarea
                  id="geojson"
                  placeholder='{"type": "Polygon", "coordinates": [...]}'
                  rows={4}
                  className="font-mono text-xs"
                />
                <p className="text-xs text-muted-foreground">
                  Paste GeoJSON polygon data or draw directly on the map above
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <Button type="button" variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          <Save className="mr-2 h-4 w-4" />
          {isSubmitting ? "Saving..." : mode === "create" ? "Create Zone" : "Save Changes"}
        </Button>
      </div>
    </form>
  );
}
