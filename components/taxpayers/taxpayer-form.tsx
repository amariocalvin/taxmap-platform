'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { MapContainer } from '@/components/maps/map-container';
import { mockZones, mockCenters } from '@/lib/mock-data';
import { toast } from 'sonner';
import { Save, X } from 'lucide-react';
import type { Taxpayer, TaxpayerType, TaxpayerStatus } from '@/types';

interface TaxpayerFormProps {
  taxpayer?: Taxpayer;
  mode: 'create' | 'edit';
}

export function TaxpayerForm({ taxpayer, mode }: TaxpayerFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: taxpayer?.name || '',
    nif: taxpayer?.nif || '',
    type: taxpayer?.type || ('INDIVIDUAL' as TaxpayerType),
    status: taxpayer?.status || ('ACTIVE' as TaxpayerStatus),
    email: taxpayer?.email || '',
    phone: taxpayer?.phone || '',
    address: taxpayer?.address || '',
    zoneId: taxpayer?.zoneId || '',
    centerId: taxpayer?.centerId || '',
    latitude: taxpayer?.latitude || null,
    longitude: taxpayer?.longitude || null,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast.success(
      mode === 'create'
        ? 'Contribuable cree avec succes'
        : 'Contribuable mis a jour avec succes'
    );
    
    setIsSubmitting(false);
    router.push('/taxpayers');
  };

  const handleLocationSelect = (lat: number, lng: number) => {
    setFormData((prev) => ({
      ...prev,
      latitude: lat,
      longitude: lng,
    }));
    toast.info(`Position selectionnee: ${lat.toFixed(4)}, ${lng.toFixed(4)}`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle>Informations Generales</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Nom complet *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Nom du contribuable"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nif">NIF *</Label>
                <Input
                  id="nif"
                  value={formData.nif}
                  onChange={(e) => setFormData((prev) => ({ ...prev, nif: e.target.value }))}
                  placeholder="NIF-2024-XXXXXX"
                  required
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="type">Type *</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value: TaxpayerType) =>
                    setFormData((prev) => ({ ...prev, type: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selectionner le type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INDIVIDUAL">Particulier</SelectItem>
                    <SelectItem value="BUSINESS">Entreprise</SelectItem>
                    <SelectItem value="CORPORATION">Societe</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Statut *</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value: TaxpayerStatus) =>
                    setFormData((prev) => ({ ...prev, status: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selectionner le statut" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ACTIVE">Actif</SelectItem>
                    <SelectItem value="INACTIVE">Inactif</SelectItem>
                    <SelectItem value="SUSPENDED">Suspendu</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="email@exemple.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Telephone</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                  placeholder="+261 XX XXX XXXX"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Adresse</Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => setFormData((prev) => ({ ...prev, address: e.target.value }))}
                placeholder="Adresse complete"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Location & Assignment */}
        <Card>
          <CardHeader>
            <CardTitle>Affectation & Localisation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="zoneId">Zone *</Label>
                <Select
                  value={formData.zoneId}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, zoneId: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selectionner la zone" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockZones.map((zone) => (
                      <SelectItem key={zone.id} value={zone.id}>
                        {zone.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="centerId">Centre Fiscal *</Label>
                <Select
                  value={formData.centerId}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, centerId: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selectionner le centre" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockCenters.map((center) => (
                      <SelectItem key={center.id} value={center.id}>
                        {center.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Position GPS</Label>
              <p className="text-xs text-muted-foreground mb-2">
                Cliquez sur la carte pour definir la position du contribuable
              </p>
              <MapContainer
                className="h-[250px]"
                selectionMode
                onLocationSelect={handleLocationSelect}
                markers={
                  formData.latitude && formData.longitude
                    ? [
                        {
                          id: 'selected',
                          lat: formData.latitude,
                          lng: formData.longitude,
                          type: 'taxpayer',
                          title: formData.name || 'Position selectionnee',
                        },
                      ]
                    : []
                }
              />
              {formData.latitude && formData.longitude && (
                <p className="text-xs text-muted-foreground mt-2">
                  Coordonnees: {formData.latitude.toFixed(4)}, {formData.longitude.toFixed(4)}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={isSubmitting}
        >
          <X className="mr-2 h-4 w-4" />
          Annuler
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          <Save className="mr-2 h-4 w-4" />
          {isSubmitting ? 'Enregistrement...' : mode === 'create' ? 'Creer' : 'Enregistrer'}
        </Button>
      </div>
    </form>
  );
}
