"use client";

import { useState } from "react";
import {
  CreditCard,
  Download,
  Filter,
  Plus,
  Search,
  Receipt,
  CheckCircle2,
  Clock,
  XCircle,
  ArrowUpRight,
  Calendar,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/layout/page-header";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { Modal, ModalHeader, ModalTitle, ModalDescription, ModalFooter } from "@/components/ui/modal";
import { Label } from "@/components/ui/label";
import { mockPayments, mockTaxpayers, type ExtendedPayment } from "@/lib/mock-data";
import { formatCurrency, formatDate, formatPaymentMethod } from "@/lib/format";
import type { PaymentStatus } from "@/types";

const statusConfig: Record<PaymentStatus, { label: string; variant: "default" | "secondary" | "destructive" | "outline"; icon: typeof CheckCircle2 }> = {
  COMPLETED: { label: "Completed", variant: "default", icon: CheckCircle2 },
  PENDING: { label: "Pending", variant: "secondary", icon: Clock },
  FAILED: { label: "Failed", variant: "destructive", icon: XCircle },
  REFUNDED: { label: "Refunded", variant: "outline", icon: ArrowUpRight },
};

export default function PaymentsPage() {
  const [payments] = useState<ExtendedPayment[]>(mockPayments);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [methodFilter, setMethodFilter] = useState<string>("all");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<ExtendedPayment | null>(null);

  const filteredPayments = payments.filter((payment) => {
    const taxpayer = mockTaxpayers.find((t) => t.id === payment.taxpayerId);
    const matchesSearch =
      payment.referenceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      taxpayer?.fullName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || payment.status === statusFilter;
    const matchesMethod = methodFilter === "all" || payment.paymentMethod === methodFilter;
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const totalRevenue = payments
    .filter((p) => p.status === "COMPLETED")
    .reduce((sum, p) => sum + p.amount, 0);
  const pendingAmount = payments
    .filter((p) => p.status === "PENDING")
    .reduce((sum, p) => sum + p.amount, 0);
  const completedCount = payments.filter((p) => p.status === "COMPLETED").length;
  const successRate = payments.length > 0 ? (completedCount / payments.length) * 100 : 0;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Payments"
        description="Manage and track all tax payments"
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button size="sm" onClick={() => setIsCreateModalOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Record Payment
            </Button>
          </div>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Total Revenue"
          value={formatCurrency(totalRevenue)}
          change={12.5}
          icon={CreditCard}
          trend="up"
        />
        <KpiCard
          title="Pending Amount"
          value={formatCurrency(pendingAmount)}
          change={-3.2}
          icon={Clock}
          trend="down"
        />
        <KpiCard
          title="Completed Payments"
          value={completedCount.toString()}
          change={8.1}
          icon={CheckCircle2}
          trend="up"
        />
        <KpiCard
          title="Success Rate"
          value={`${successRate.toFixed(1)}%`}
          change={2.3}
          icon={Receipt}
          trend="up"
        />
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="flex items-center gap-2">
              <Receipt className="h-5 w-5" />
              Payment Records
            </CardTitle>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 sm:flex-initial">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search payments..."
                  className="pl-8 sm:w-[200px]"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[130px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="COMPLETED">Completed</SelectItem>
                  <SelectItem value="PENDING">Pending</SelectItem>
                  <SelectItem value="FAILED">Failed</SelectItem>
                  <SelectItem value="REFUNDED">Refunded</SelectItem>
                </SelectContent>
              </Select>
              <Select value={methodFilter} onValueChange={setMethodFilter}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="Method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Methods</SelectItem>
                  <SelectItem value="CASH">Cash</SelectItem>
                  <SelectItem value="MOBILE_MONEY">Mobile Money</SelectItem>
                  <SelectItem value="BANK_TRANSFER">Bank Transfer</SelectItem>
                  <SelectItem value="CHECK">Check</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="px-4 py-3 text-left font-medium">Reference</th>
                    <th className="px-4 py-3 text-left font-medium">Taxpayer</th>
                    <th className="px-4 py-3 text-left font-medium">Amount</th>
                    <th className="px-4 py-3 text-left font-medium">Method</th>
                    <th className="px-4 py-3 text-left font-medium">Status</th>
                    <th className="px-4 py-3 text-left font-medium">Date</th>
                    <th className="px-4 py-3 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPayments.map((payment) => {
                    const taxpayer = mockTaxpayers.find((t) => t.id === payment.taxpayerId);
                    const status = statusConfig[payment.status];
                    const StatusIcon = status.icon;
                    return (
                      <tr key={payment.id} className="border-b transition-colors hover:bg-muted/50">
                        <td className="px-4 py-3">
                          <span className="font-mono text-xs">{payment.referenceNumber}</span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-col">
                            <span className="font-medium">{taxpayer?.fullName || "Unknown"}</span>
                            <span className="text-xs text-muted-foreground">{taxpayer?.taxIdentificationNumber}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 font-medium">{formatCurrency(payment.amount)}</td>
                        <td className="px-4 py-3">
                          <Badge variant="outline">{formatPaymentMethod(payment.paymentMethod)}</Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant={status.variant} className="flex w-fit items-center gap-1">
                            <StatusIcon className="h-3 w-3" />
                            {status.label}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {formatDate(payment.paymentDate)}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedPayment(payment)}
                          >
                            View
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {filteredPayments.length === 0 && (
              <div className="py-12 text-center text-muted-foreground">
                No payments found matching your criteria.
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Modal open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <ModalHeader>
          <ModalTitle>Record New Payment</ModalTitle>
          <ModalDescription>Enter payment details to record a new transaction.</ModalDescription>
        </ModalHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="taxpayer">Taxpayer</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select taxpayer" />
              </SelectTrigger>
              <SelectContent>
                {mockTaxpayers.map((taxpayer) => (
                  <SelectItem key={taxpayer.id} value={taxpayer.id}>
                    {taxpayer.fullName} - {taxpayer.taxIdentificationNumber}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="amount">Amount</Label>
            <Input id="amount" type="number" placeholder="0.00" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="method">Payment Method</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="CASH">Cash</SelectItem>
                <SelectItem value="MOBILE_MONEY">Mobile Money</SelectItem>
                <SelectItem value="BANK_TRANSFER">Bank Transfer</SelectItem>
                <SelectItem value="CHECK">Check</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="fiscalYear">Fiscal Year</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2023">2023</SelectItem>
                <SelectItem value="2022">2022</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="notes">Notes</Label>
            <Input id="notes" placeholder="Optional payment notes" />
          </div>
        </div>
        <ModalFooter>
          <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => setIsCreateModalOpen(false)}>Record Payment</Button>
        </ModalFooter>
      </Modal>

      <Modal open={!!selectedPayment} onOpenChange={() => setSelectedPayment(null)}>
        {selectedPayment && (
          <>
            <ModalHeader>
              <ModalTitle>Payment Details</ModalTitle>
              <ModalDescription>Reference: {selectedPayment.referenceNumber}</ModalDescription>
            </ModalHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Amount</Label>
                  <p className="text-lg font-semibold">{formatCurrency(selectedPayment.amount)}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Status</Label>
                  <Badge variant={statusConfig[selectedPayment.status].variant} className="mt-1">
                    {statusConfig[selectedPayment.status].label}
                  </Badge>
                </div>
                <div>
                  <Label className="text-muted-foreground">Payment Method</Label>
                  <p>{formatPaymentMethod(selectedPayment.paymentMethod)}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Fiscal Year</Label>
                  <p>{selectedPayment.fiscalYear}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Payment Date</Label>
                  <p>{formatDate(selectedPayment.paymentDate)}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Processed By</Label>
                  <p>{selectedPayment.processedBy || "System"}</p>
                </div>
              </div>
              {selectedPayment.notes && (
                <div>
                  <Label className="text-muted-foreground">Notes</Label>
                  <p className="text-sm">{selectedPayment.notes}</p>
                </div>
              )}
            </div>
            <ModalFooter>
              <Button variant="outline" onClick={() => setSelectedPayment(null)}>
                Close
              </Button>
              <Button variant="outline">
                <Receipt className="mr-2 h-4 w-4" />
                Print Receipt
              </Button>
            </ModalFooter>
          </>
        )}
      </Modal>
    </div>
  );
}
