'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PageHeader } from '@/components/layout/page-header';
import { DataTable, Column } from '@/components/data-table/data-table';
import { StatusBadge } from '@/components/ui/status-badge';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { DropdownMenuItem, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { mockTaxpayers, mockZones, mockCenters } from '@/lib/mock-data';
import { formatCompactCurrency } from '@/lib/format';
import { typeLabels } from '@/lib/format';
import { Plus, Eye, Pencil, Trash2, MapPin } from 'lucide-react';
import type { Taxpayer, TaxpayerType, TaxpayerStatus } from '@/types';

export default function TaxpayersPage() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [zoneFilter, setZoneFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const columns: Column<Taxpayer>[] = [
    {
      key: 'name',
      header: 'Contribuable',
      cell: (item) => (
        <div>
          <p className="font-medium">{item.name}</p>
          <p className="text-xs text-muted-foreground">{item.nif}</p>
        </div>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      cell: (item) => (
        <Badge variant="outline">{typeLabels[item.type]}</Badge>
      ),
    },
    {
      key: 'zone',
      header: 'Zone',
      cell: (item) => (
        <div className="flex items-center gap-1">
          <MapPin className="h-3 w-3 text-muted-foreground" />
          <span className="text-sm">{item.zoneName}</span>
        </div>
      ),
    },
    {
      key: 'center',
      header: 'Centre',
      cell: (item) => <span className="text-sm">{item.centerName}</span>,
    },
    {
      key: 'revenue',
      header: 'Revenus',
      cell: (item) => (
        <span className="font-medium text-primary">
          {formatCompactCurrency(item.totalRevenue)}
        </span>
      ),
      className: 'text-right',
    },
    {
      key: 'status',
      header: 'Statut',
      cell: (item) => <StatusBadge status={item.status} />,
    },
  ];

  const filteredData = mockTaxpayers.filter((tp) => {
    if (zoneFilter !== 'all' && tp.zoneId !== zoneFilter) return false;
    if (typeFilter !== 'all' && tp.type !== typeFilter) return false;
    if (statusFilter !== 'all' && tp.status !== statusFilter) return false;
    return true;
  });

  const filterContent = (
    <div className="grid gap-4 sm:grid-cols-3">
      <div className="space-y-2">
        <label className="text-sm font-medium">Zone</label>
        <Select value={zoneFilter} onValueChange={setZoneFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Toutes les zones" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les zones</SelectItem>
            {mockZones.map((zone) => (
              <SelectItem key={zone.id} value={zone.id}>
                {zone.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Type</label>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Tous les types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les types</SelectItem>
            <SelectItem value="INDIVIDUAL">Particulier</SelectItem>
            <SelectItem value="BUSINESS">Entreprise</SelectItem>
            <SelectItem value="CORPORATION">Societe</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Statut</label>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Tous les statuts" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les statuts</SelectItem>
            <SelectItem value="ACTIVE">Actif</SelectItem>
            <SelectItem value="INACTIVE">Inactif</SelectItem>
            <SelectItem value="SUSPENDED">Suspendu</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Contribuables"
        description="Gestion des contribuables enregistres dans le systeme fiscal"
        breadcrumbs={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Contribuables' },
        ]}
        actions={
          <Button asChild>
            <Link href="/taxpayers/create">
              <Plus className="mr-2 h-4 w-4" />
              Ajouter un contribuable
            </Link>
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={filteredData}
        selectable
        searchPlaceholder="Rechercher par nom ou NIF..."
        showFilters
        filterContent={filterContent}
        onRowClick={(item) => router.push(`/taxpayers/${item.id}`)}
        onExport={() => console.log('Export taxpayers')}
        pagination={{
          page,
          pageSize,
          total: filteredData.length,
          onPageChange: setPage,
          onPageSizeChange: setPageSize,
        }}
        actions={(item) => (
          <>
            <DropdownMenuItem asChild>
              <Link href={`/taxpayers/${item.id}`}>
                <Eye className="mr-2 h-4 w-4" />
                Voir details
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={`/taxpayers/${item.id}/edit`}>
                <Pencil className="mr-2 h-4 w-4" />
                Modifier
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:text-destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Supprimer
            </DropdownMenuItem>
          </>
        )}
      />
    </div>
  );
}
