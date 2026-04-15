'use client';

import { use } from 'react';
import Link from 'next/link';
import { PageHeader } from '@/components/layout/page-header';
import { MapContainer } from '@/components/maps/map-container';
import { StatusBadge } from '@/components/ui/status-badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { mockTaxpayers, mockPayments, mockFieldVisits } from '@/lib/mock-data';
import { formatCurrency, formatDate, typeLabels, paymentMethodLabels } from '@/lib/format';
import {
  Pencil,
  Mail,
  Phone,
  MapPin,
  Building2,
  Calendar,
  DollarSign,
  User,
  FileText,
  ClipboardList,
} from 'lucide-react';
import type { MapMarker } from '@/components/maps/map-container';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function TaxpayerDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const taxpayer = mockTaxpayers.find((tp) => tp.id === id) || mockTaxpayers[0];
  const taxpayerPayments = mockPayments.filter((p) => p.taxpayerId === taxpayer.id);
  const taxpayerVisits = mockFieldVisits.filter((v) => v.taxpayerId === taxpayer.id);

  const marker: MapMarker[] = taxpayer.latitude && taxpayer.longitude
    ? [{
        id: taxpayer.id,
        lat: taxpayer.latitude,
        lng: taxpayer.longitude,
        type: 'taxpayer',
        title: taxpayer.name,
        subtitle: taxpayer.nif,
      }]
    : [];

  return (
    <div className="space-y-6">
      <PageHeader
        title={taxpayer.name}
        description={taxpayer.nif}
        breadcrumbs={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Contribuables', href: '/taxpayers' },
          { label: taxpayer.name },
        ]}
        actions={
          <Button asChild>
            <Link href={`/taxpayers/${id}/edit`}>
              <Pencil className="mr-2 h-4 w-4" />
              Modifier
            </Link>
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Profile Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Informations</span>
              <StatusBadge status={taxpayer.status} />
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <User className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">{taxpayer.name}</h3>
                <Badge variant="outline">{typeLabels[taxpayer.type]}</Badge>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-border">
              <div className="flex items-center gap-3 text-sm">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">NIF:</span>
                <span className="font-medium">{taxpayer.nif}</span>
              </div>
              {taxpayer.email && (
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Email:</span>
                  <a href={`mailto:${taxpayer.email}`} className="font-medium text-primary hover:underline">
                    {taxpayer.email}
                  </a>
                </div>
              )}
              {taxpayer.phone && (
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Telephone:</span>
                  <span className="font-medium">{taxpayer.phone}</span>
                </div>
              )}
              {taxpayer.address && (
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Adresse:</span>
                  <span className="font-medium">{taxpayer.address}</span>
                </div>
              )}
            </div>

            <div className="space-y-3 pt-4 border-t border-border">
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Zone:</span>
                <span className="font-medium">{taxpayer.zoneName}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Centre:</span>
                <span className="font-medium">{taxpayer.centerName}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
              <div className="rounded-lg bg-muted/50 p-3 text-center">
                <DollarSign className="mx-auto h-5 w-5 text-primary" />
                <p className="mt-1 text-lg font-semibold">{formatCurrency(taxpayer.totalRevenue)}</p>
                <p className="text-xs text-muted-foreground">Total Revenus</p>
              </div>
              <div className="rounded-lg bg-muted/50 p-3 text-center">
                <Calendar className="mx-auto h-5 w-5 text-primary" />
                <p className="mt-1 text-lg font-semibold">
                  {taxpayer.lastPaymentDate ? formatDate(taxpayer.lastPaymentDate) : '-'}
                </p>
                <p className="text-xs text-muted-foreground">Dernier Paiement</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Map Card */}
        <Card>
          <CardHeader>
            <CardTitle>Localisation</CardTitle>
          </CardHeader>
          <CardContent>
            <MapContainer className="h-[350px]" markers={marker} />
            {taxpayer.latitude && taxpayer.longitude && (
              <p className="mt-2 text-xs text-muted-foreground text-center">
                Coordonnees: {taxpayer.latitude.toFixed(4)}, {taxpayer.longitude.toFixed(4)}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Tabs for Payments, Visits, Audit */}
      <Card>
        <Tabs defaultValue="payments" className="w-full">
          <CardHeader className="pb-0">
            <TabsList>
              <TabsTrigger value="payments" className="gap-2">
                <DollarSign className="h-4 w-4" />
                Paiements ({taxpayerPayments.length})
              </TabsTrigger>
              <TabsTrigger value="visits" className="gap-2">
                <ClipboardList className="h-4 w-4" />
                Visites ({taxpayerVisits.length})
              </TabsTrigger>
              <TabsTrigger value="audit" className="gap-2">
                <FileText className="h-4 w-4" />
                Historique
              </TabsTrigger>
            </TabsList>
          </CardHeader>
          <CardContent className="pt-4">
            <TabsContent value="payments" className="mt-0">
              {taxpayerPayments.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Reference</TableHead>
                      <TableHead>Montant</TableHead>
                      <TableHead>Methode</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {taxpayerPayments.map((payment) => (
                      <TableRow key={payment.id}>
                        <TableCell className="font-medium">{payment.reference}</TableCell>
                        <TableCell>{formatCurrency(payment.amount)}</TableCell>
                        <TableCell>{paymentMethodLabels[payment.method]}</TableCell>
                        <TableCell>{formatDate(payment.paidAt)}</TableCell>
                        <TableCell><StatusBadge status={payment.status} /></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <p className="py-8 text-center text-muted-foreground">Aucun paiement enregistre</p>
              )}
            </TabsContent>

            <TabsContent value="visits" className="mt-0">
              {taxpayerVisits.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Agent</TableHead>
                      <TableHead>Date Planifiee</TableHead>
                      <TableHead>Date Visite</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {taxpayerVisits.map((visit) => (
                      <TableRow key={visit.id}>
                        <TableCell className="font-medium">{visit.agentName}</TableCell>
                        <TableCell>{formatDate(visit.scheduledDate)}</TableCell>
                        <TableCell>{visit.visitedAt ? formatDate(visit.visitedAt) : '-'}</TableCell>
                        <TableCell><StatusBadge status={visit.status} /></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <p className="py-8 text-center text-muted-foreground">Aucune visite enregistree</p>
              )}
            </TabsContent>

            <TabsContent value="audit" className="mt-0">
              <div className="space-y-4 py-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    <User className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Contribuable cree</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(taxpayer.createdAt)} par Admin
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10">
                    <Pencil className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Derniere modification</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(taxpayer.updatedAt)}
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </CardContent>
        </Tabs>
      </Card>
    </div>
  );
}
