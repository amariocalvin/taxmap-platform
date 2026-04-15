'use client';

import { use } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { TaxpayerForm } from '@/components/taxpayers/taxpayer-form';
import { mockTaxpayers } from '@/lib/mock-data';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function EditTaxpayerPage({ params }: PageProps) {
  const { id } = use(params);
  const taxpayer = mockTaxpayers.find((tp) => tp.id === id) || mockTaxpayers[0];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Modifier le Contribuable"
        description={`Modification de ${taxpayer.name}`}
        breadcrumbs={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Contribuables', href: '/taxpayers' },
          { label: taxpayer.name, href: `/taxpayers/${id}` },
          { label: 'Modifier' },
        ]}
      />

      <TaxpayerForm mode="edit" taxpayer={taxpayer} />
    </div>
  );
}
