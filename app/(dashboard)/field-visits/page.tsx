"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Download,
  Filter,
  Plus,
  Search,
  Calendar,
  User,
  CheckCircle2,
  Clock,
  XCircle,
  AlertTriangle,
  Navigation,
  Camera,
  FileText,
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
import { KPICard } from "@/components/dashboard/kpi-card";
import { MapContainer } from "@/components/maps/map-container";
import { Modal, ModalHeader, ModalTitle, ModalDescription, ModalFooter } from "@/components/ui/modal";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { mockFieldVisits, mockTaxpayers, mockUsers, type ExtendedFieldVisit } from "@/lib/mock-data";
import { formatDate } from "@/lib/format";
import type { VisitStatus } from "@/types";

const statusConfig: Record<VisitStatus, { label: string; variant: "default" | "secondary" | "destructive" | "outline"; icon: typeof CheckCircle2 }> = {
  COMPLETED: { label: "Completed", variant: "default", icon: CheckCircle2 },
  SCHEDULED: { label: "Scheduled", variant: "secondary", icon: Clock },
  IN_PROGRESS: { label: "In Progress", variant: "outline", icon: Navigation },
  CANCELLED: { label: "Cancelled", variant: "destructive", icon: XCircle },
};

const purposeLabels: Record<string, string> = {
  ASSESSMENT: "Property Assessment",
  VERIFICATION: "Document Verification",
  COLLECTION: "Tax Collection",
  FOLLOW_UP: "Follow-up Visit",
  INSPECTION: "Property Inspection",
};

export default function FieldVisitsPage() {
  const [visits] = useState<ExtendedFieldVisit[]>(mockFieldVisits);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [purposeFilter, setPurposeFilter] = useState<string>("all");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedVisit, setSelectedVisit] = useState<ExtendedFieldVisit | null>(null);
  const [viewMode, setViewMode] = useState<"list" | "map">("list");

  const filteredVisits = visits.filter((visit) => {
    const taxpayer = mockTaxpayers.find((t) => t.id === visit.taxpayerId);
    const agent = mockUsers.find((u) => u.id === visit.agentId);
    const matchesSearch =
      taxpayer?.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent?.fullName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || visit.status === statusFilter;
    const matchesPurpose = purposeFilter === "all" || visit.purpose === purposeFilter;
    return matchesSearch && matchesStatus && matchesPurpose;
  });

  const completedVisits = visits.filter((v) => v.status === "COMPLETED").length;
  const scheduledVisits = visits.filter((v) => v.status === "SCHEDULED").length;
  const inProgressVisits = visits.filter((v) => v.status === "IN_PROGRESS").length;
  const avgDuration = visits
    .filter((v) => v.duration)
    .reduce((sum, v) => sum + (v.duration || 0), 0) / Math.max(visits.filter((v) => v.duration).length, 1);

  const mapMarkers = filteredVisits
    .filter((v) => v.gpsCoordinates)
    .map((v) => ({
      id: v.id,
      lat: v.gpsCoordinates!.latitude,
      lng: v.gpsCoordinates!.longitude,
      title: mockTaxpayers.find((t) => t.id === v.taxpayerId)?.fullName || "Unknown",
      type: "visit" as const,
    }));

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Field Visits"
        description="Manage field agent visits and property assessments"
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button size="sm" onClick={() => setIsCreateModalOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Schedule Visit
            </Button>
          </div>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Completed Visits"
          value={completedVisits.toString()}
          change={15.2}
          icon={CheckCircle2}
          trend="up"
        />
        <KPICard
          title="Scheduled"
          value={scheduledVisits.toString()}
          change={8.3}
          icon={<Calendar />}
          trend="up"
        />
        <KPICard
          title="In Progress"
          value={inProgressVisits.toString()}
          change={-2.1}
          icon={<Navigation />}
          trend="down"
        />
        <KPICard
          title="Avg. Duration"
          value={`${Math.round(avgDuration)} min`}
          change={-5.4}
          icon={Clock}
          trend="down"
        />
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Visit Records
            </CardTitle>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex rounded-md border">
                <Button
                  variant={viewMode === "list" ? "secondary" : "ghost"}
                  size="sm"
                  className="rounded-r-none"
                  onClick={() => setViewMode("list")}
                >
                  <FileText className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "map" ? "secondary" : "ghost"}
                  size="sm"
                  className="rounded-l-none"
                  onClick={() => setViewMode("map")}
                >
                  <MapPin className="h-4 w-4" />
                </Button>
              </div>
              <div className="relative flex-1 sm:flex-initial">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search visits..."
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
                  <SelectItem value="SCHEDULED">Scheduled</SelectItem>
                  <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                  <SelectItem value="CANCELLED">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Select value={purposeFilter} onValueChange={setPurposeFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Purpose" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Purposes</SelectItem>
                  <SelectItem value="ASSESSMENT">Assessment</SelectItem>
                  <SelectItem value="VERIFICATION">Verification</SelectItem>
                  <SelectItem value="COLLECTION">Collection</SelectItem>
                  <SelectItem value="FOLLOW_UP">Follow-up</SelectItem>
                  <SelectItem value="INSPECTION">Inspection</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {viewMode === "map" ? (
            <MapContainer
              height="500px"
              markers={mapMarkers}
              showControls
              onMarkerClick={(id) => {
                const visit = filteredVisits.find((v) => v.id === id);
                if (visit) setSelectedVisit(visit);
              }}
            />
          ) : (
            <div className="rounded-md border">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="px-4 py-3 text-left font-medium">Taxpayer</th>
                      <th className="px-4 py-3 text-left font-medium">Agent</th>
                      <th className="px-4 py-3 text-left font-medium">Purpose</th>
                      <th className="px-4 py-3 text-left font-medium">Status</th>
                      <th className="px-4 py-3 text-left font-medium">Scheduled</th>
                      <th className="px-4 py-3 text-left font-medium">Location</th>
                      <th className="px-4 py-3 text-right font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredVisits.map((visit) => {
                      const taxpayer = mockTaxpayers.find((t) => t.id === visit.taxpayerId);
                      const agent = mockUsers.find((u) => u.id === visit.agentId);
                      const status = statusConfig[visit.status];
                      const StatusIcon = status.icon;
                      return (
                        <tr key={visit.id} className="border-b transition-colors hover:bg-muted/50">
                          <td className="px-4 py-3">
                            <Link
                              href={`/taxpayers/${visit.taxpayerId}`}
                              className="font-medium text-primary hover:underline"
                            >
                              {taxpayer?.fullName || "Unknown"}
                            </Link>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10">
                                <User className="h-4 w-4 text-primary" />
                              </div>
                              <span>{agent?.fullName || "Unassigned"}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <Badge variant="outline">{purposeLabels[visit.purpose] || visit.purpose}</Badge>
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
                              {formatDate(visit.scheduledDate)}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            {visit.gpsCoordinates ? (
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <MapPin className="h-3 w-3" />
                                {visit.gpsCoordinates.latitude.toFixed(4)}, {visit.gpsCoordinates.longitude.toFixed(4)}
                              </div>
                            ) : (
                              <span className="text-xs text-muted-foreground">No GPS data</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setSelectedVisit(visit)}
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
              {filteredVisits.length === 0 && (
                <div className="py-12 text-center text-muted-foreground">
                  No field visits found matching your criteria.
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <Modal open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <ModalHeader>
          <ModalTitle>Schedule Field Visit</ModalTitle>
          <ModalDescription>Create a new field visit assignment.</ModalDescription>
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
            <Label htmlFor="agent">Field Agent</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select agent" />
              </SelectTrigger>
              <SelectContent>
                {mockUsers
                  .filter((u) => u.role === "FIELD_AGENT")
                  .map((agent) => (
                    <SelectItem key={agent.id} value={agent.id}>
                      {agent.fullName}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="purpose">Visit Purpose</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select purpose" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ASSESSMENT">Property Assessment</SelectItem>
                <SelectItem value="VERIFICATION">Document Verification</SelectItem>
                <SelectItem value="COLLECTION">Tax Collection</SelectItem>
                <SelectItem value="FOLLOW_UP">Follow-up Visit</SelectItem>
                <SelectItem value="INSPECTION">Property Inspection</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="date">Scheduled Date</Label>
            <Input id="date" type="datetime-local" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea id="notes" placeholder="Visit instructions or notes..." />
          </div>
        </div>
        <ModalFooter>
          <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => setIsCreateModalOpen(false)}>Schedule Visit</Button>
        </ModalFooter>
      </Modal>

      <Modal open={!!selectedVisit} onOpenChange={() => setSelectedVisit(null)}>
        {selectedVisit && (
          <>
            <ModalHeader>
              <ModalTitle>Visit Details</ModalTitle>
              <ModalDescription>
                {purposeLabels[selectedVisit.purpose] || selectedVisit.purpose}
              </ModalDescription>
            </ModalHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Taxpayer</Label>
                  <p className="font-medium">
                    {mockTaxpayers.find((t) => t.id === selectedVisit.taxpayerId)?.fullName}
                  </p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Status</Label>
                  <Badge variant={statusConfig[selectedVisit.status].variant} className="mt-1">
                    {statusConfig[selectedVisit.status].label}
                  </Badge>
                </div>
                <div>
                  <Label className="text-muted-foreground">Assigned Agent</Label>
                  <p>{mockUsers.find((u) => u.id === selectedVisit.agentId)?.fullName}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Scheduled Date</Label>
                  <p>{formatDate(selectedVisit.scheduledDate)}</p>
                </div>
                {selectedVisit.duration && (
                  <div>
                    <Label className="text-muted-foreground">Duration</Label>
                    <p>{selectedVisit.duration} minutes</p>
                  </div>
                )}
                {selectedVisit.gpsCoordinates && (
                  <div>
                    <Label className="text-muted-foreground">GPS Coordinates</Label>
                    <p className="text-sm">
                      {selectedVisit.gpsCoordinates.latitude.toFixed(6)}, {selectedVisit.gpsCoordinates.longitude.toFixed(6)}
                    </p>
                  </div>
                )}
              </div>
              {selectedVisit.notes && (
                <div>
                  <Label className="text-muted-foreground">Notes</Label>
                  <p className="text-sm">{selectedVisit.notes}</p>
                </div>
              )}
              {selectedVisit.findings && (
                <div>
                  <Label className="text-muted-foreground">Findings</Label>
                  <p className="text-sm">{selectedVisit.findings}</p>
                </div>
              )}
              {selectedVisit.photos && selectedVisit.photos.length > 0 && (
                <div>
                  <Label className="text-muted-foreground">Photos</Label>
                  <div className="mt-2 flex gap-2">
                    {selectedVisit.photos.map((photo, idx) => (
                      <div
                        key={idx}
                        className="flex h-16 w-16 items-center justify-center rounded border bg-muted"
                      >
                        <Camera className="h-6 w-6 text-muted-foreground" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <ModalFooter>
              <Button variant="outline" onClick={() => setSelectedVisit(null)}>
                Close
              </Button>
              {selectedVisit.status === "SCHEDULED" && (
                <Button>
                  <Navigation className="mr-2 h-4 w-4" />
                  Start Visit
                </Button>
              )}
            </ModalFooter>
          </>
        )}
      </Modal>
    </div>
  );
}
