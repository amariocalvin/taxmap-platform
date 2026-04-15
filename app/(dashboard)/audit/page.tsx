"use client";

import { useState } from "react";
import {
  Activity,
  Download,
  Filter,
  Search,
  FileText,
  User,
  Calendar,
  Clock,
  Eye,
  Edit,
  Trash2,
  Plus,
  LogIn,
  LogOut,
  AlertTriangle,
  CheckCircle,
  Database,
  Settings,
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
import { Modal, ModalHeader, ModalTitle, ModalDescription, ModalFooter } from "@/components/ui/modal";
import { Label } from "@/components/ui/label";
import { mockAuditLogs, mockUsers, type ExtendedAuditLog } from "@/lib/mock-data";
import { formatDate, formatDateTime } from "@/lib/format";
import type { AuditAction } from "@/types";

const actionIcons: Record<AuditAction, typeof Eye> = {
  CREATE: Plus,
  READ: Eye,
  UPDATE: Edit,
  DELETE: Trash2,
  LOGIN: LogIn,
  LOGOUT: LogOut,
  EXPORT: Download,
  IMPORT: Database,
};

const actionColors: Record<AuditAction, string> = {
  CREATE: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  READ: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  UPDATE: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  DELETE: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  LOGIN: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
  LOGOUT: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400",
  EXPORT: "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400",
  IMPORT: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400",
};

const entityLabels: Record<string, string> = {
  TAXPAYER: "Taxpayer",
  PAYMENT: "Payment",
  ZONE: "Zone",
  CENTER: "Center",
  USER: "User",
  FIELD_VISIT: "Field Visit",
  SYSTEM: "System",
};

export default function AuditPage() {
  const [logs] = useState<ExtendedAuditLog[]>(mockAuditLogs);
  const [searchTerm, setSearchTerm] = useState("");
  const [actionFilter, setActionFilter] = useState<string>("all");
  const [entityFilter, setEntityFilter] = useState<string>("all");
  const [dateRange, setDateRange] = useState<string>("all");
  const [selectedLog, setSelectedLog] = useState<ExtendedAuditLog | null>(null);

  const filteredLogs = logs.filter((log) => {
    const user = mockUsers.find((u) => u.id === log.userId);
    const matchesSearch =
      user?.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.ipAddress?.includes(searchTerm);
    const matchesAction = actionFilter === "all" || log.action === actionFilter;
    const matchesEntity = entityFilter === "all" || log.entityType === entityFilter;

    let matchesDate = true;
    if (dateRange !== "all") {
      const logDate = new Date(log.timestamp);
      const now = new Date();
      switch (dateRange) {
        case "today":
          matchesDate = logDate.toDateString() === now.toDateString();
          break;
        case "week":
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          matchesDate = logDate >= weekAgo;
          break;
        case "month":
          const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          matchesDate = logDate >= monthAgo;
          break;
      }
    }
    return matchesSearch && matchesAction && matchesEntity && matchesDate;
  });

  const totalLogs = logs.length;
  const todayLogs = logs.filter((l) => new Date(l.timestamp).toDateString() === new Date().toDateString()).length;
  const criticalActions = logs.filter((l) => l.action === "DELETE" || l.action === "UPDATE").length;
  const uniqueUsers = new Set(logs.map((l) => l.userId)).size;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Audit Log"
        description="Track all system activities and user actions"
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export Logs
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Button>
          </div>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total Events"
          value={totalLogs.toString()}
          change={8.5}
          icon={Activity}
          trend="up"
        />
        <KPICard
          title="Today&apos;s Events"
          value={todayLogs.toString()}
          change={12.3}
          icon={Calendar}
          trend="up"
        />
        <KPICard
          title="Critical Actions"
          value={criticalActions.toString()}
          change={-5.2}
          icon={AlertTriangle}
          trend="down"
        />
        <KPICard
          title="Active Users"
          value={uniqueUsers.toString()}
          change={3.1}
          icon={User}
          trend="up"
        />
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Activity Log
            </CardTitle>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 sm:flex-initial">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search logs..."
                  className="pl-8 sm:w-[200px]"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={actionFilter} onValueChange={setActionFilter}>
                <SelectTrigger className="w-[120px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Action" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Actions</SelectItem>
                  <SelectItem value="CREATE">Create</SelectItem>
                  <SelectItem value="READ">Read</SelectItem>
                  <SelectItem value="UPDATE">Update</SelectItem>
                  <SelectItem value="DELETE">Delete</SelectItem>
                  <SelectItem value="LOGIN">Login</SelectItem>
                  <SelectItem value="LOGOUT">Logout</SelectItem>
                  <SelectItem value="EXPORT">Export</SelectItem>
                </SelectContent>
              </Select>
              <Select value={entityFilter} onValueChange={setEntityFilter}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="Entity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Entities</SelectItem>
                  <SelectItem value="TAXPAYER">Taxpayer</SelectItem>
                  <SelectItem value="PAYMENT">Payment</SelectItem>
                  <SelectItem value="ZONE">Zone</SelectItem>
                  <SelectItem value="CENTER">Center</SelectItem>
                  <SelectItem value="USER">User</SelectItem>
                  <SelectItem value="FIELD_VISIT">Field Visit</SelectItem>
                  <SelectItem value="SYSTEM">System</SelectItem>
                </SelectContent>
              </Select>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-[120px]">
                  <Calendar className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Date" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">Last 7 Days</SelectItem>
                  <SelectItem value="month">Last 30 Days</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredLogs.map((log) => {
              const user = mockUsers.find((u) => u.id === log.userId);
              const ActionIcon = actionIcons[log.action];
              return (
                <div
                  key={log.id}
                  className="flex items-start gap-4 rounded-lg border p-4 transition-colors hover:bg-muted/50"
                >
                  <div className={`rounded-full p-2 ${actionColors[log.action]}`}>
                    <ActionIcon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{user?.fullName || "System"}</span>
                      <Badge variant="outline" className="text-xs">
                        {log.action}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {entityLabels[log.entityType] || log.entityType}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{log.description}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatDateTime(log.timestamp)}
                      </div>
                      {log.ipAddress && (
                        <div className="flex items-center gap-1">
                          <span>IP: {log.ipAddress}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedLog(log)}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              );
            })}
            {filteredLogs.length === 0 && (
              <div className="py-12 text-center text-muted-foreground">
                No audit logs found matching your criteria.
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Modal open={!!selectedLog} onOpenChange={() => setSelectedLog(null)}>
        {selectedLog && (
          <>
            <ModalHeader>
              <ModalTitle>Audit Log Details</ModalTitle>
              <ModalDescription>ID: {selectedLog.id}</ModalDescription>
            </ModalHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">User</Label>
                  <p className="font-medium">
                    {mockUsers.find((u) => u.id === selectedLog.userId)?.fullName || "System"}
                  </p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Action</Label>
                  <Badge className={actionColors[selectedLog.action]} variant="secondary">
                    {selectedLog.action}
                  </Badge>
                </div>
                <div>
                  <Label className="text-muted-foreground">Entity Type</Label>
                  <p>{entityLabels[selectedLog.entityType] || selectedLog.entityType}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Entity ID</Label>
                  <p className="font-mono text-sm">{selectedLog.entityId}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Timestamp</Label>
                  <p>{formatDateTime(selectedLog.timestamp)}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">IP Address</Label>
                  <p>{selectedLog.ipAddress || "N/A"}</p>
                </div>
              </div>
              <div>
                <Label className="text-muted-foreground">Description</Label>
                <p className="text-sm">{selectedLog.description}</p>
              </div>
              {selectedLog.metadata && (
                <div>
                  <Label className="text-muted-foreground">Metadata</Label>
                  <pre className="mt-1 rounded bg-muted p-2 text-xs overflow-x-auto">
                    {JSON.stringify(selectedLog.metadata, null, 2)}
                  </pre>
                </div>
              )}
            </div>
            <ModalFooter>
              <Button variant="outline" onClick={() => setSelectedLog(null)}>
                Close
              </Button>
            </ModalFooter>
          </>
        )}
      </Modal>
    </div>
  );
}
