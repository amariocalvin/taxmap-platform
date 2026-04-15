'use client';

import { PageHeader } from '@/components/layout/page-header';
import { TaxpayerForm } from '@/components/taxpayers/taxpayer-form';

export default function CreateTaxpayerPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Nouveau Contribuable"
        description="Creer un nouveau contribuable dans le systeme fiscal"
        breadcrumbs={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Contribuables', href: '/taxpayers' },
          { label: 'Nouveau' },
        ]}
      />

      <TaxpayerForm mode="create" />
    </div>
  );
}
