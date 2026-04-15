"use client";

import { useState } from "react";
import {
  BarChart3,
  Download,
  Calendar,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  MapPin,
  PieChart,
  Activity,
  Target,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { MapContainer } from "@/components/maps/map-container";
import { Progress } from "@/components/ui/progress";
import { formatCurrency } from "@/lib/format";
import { mockZones, mockCenters, mockPayments, mockTaxpayers, mockFieldVisits } from "@/lib/mock-data";

const monthlyData = [
  { month: "Jan", revenue: 125000, target: 150000, taxpayers: 234 },
  { month: "Feb", revenue: 142000, target: 150000, taxpayers: 256 },
  { month: "Mar", revenue: 158000, target: 150000, taxpayers: 278 },
  { month: "Apr", revenue: 135000, target: 160000, taxpayers: 245 },
  { month: "May", revenue: 172000, target: 160000, taxpayers: 312 },
  { month: "Jun", revenue: 189000, target: 175000, taxpayers: 345 },
];

const zonePerformance = [
  { zone: "Zone A", collection: 78, target: 100, color: "bg-chart-1" },
  { zone: "Zone B", collection: 65, target: 100, color: "bg-chart-2" },
  { zone: "Zone C", collection: 92, target: 100, color: "bg-chart-3" },
  { zone: "Zone D", collection: 54, target: 100, color: "bg-chart-4" },
  { zone: "Zone E", collection: 81, target: 100, color: "bg-chart-5" },
];

const topCollectors = [
  { name: "Marie Dupont", collections: 45, amount: 125000, trend: 12.5 },
  { name: "Jean Martin", collections: 38, amount: 98000, trend: 8.2 },
  { name: "Sophie Bernard", collections: 35, amount: 87000, trend: -3.1 },
  { name: "Pierre Durand", collections: 32, amount: 76000, trend: 15.8 },
  { name: "Claire Petit", collections: 28, amount: 68000, trend: 5.4 },
];

export default function AnalyticsPage() {
  const [period, setPeriod] = useState("month");
  const [selectedZone, setSelectedZone] = useState("all");

  const totalRevenue = mockPayments
    .filter((p) => p.status === "COMPLETED")
    .reduce((sum, p) => sum + p.amount, 0);
  const totalTaxpayers = mockTaxpayers.length;
  const activeTaxpayers = mockTaxpayers.filter((t) => t.status === "ACTIVE").length;
  const completedVisits = mockFieldVisits.filter((v) => v.status === "COMPLETED").length;

  const collectionRate = (activeTaxpayers / totalTaxpayers) * 100;
  const revenueGrowth = 15.8;
  const targetAchievement = 87.5;

  const zoneMarkers = mockZones.map((zone) => ({
    id: zone.id,
    position: [zone.center.latitude, zone.center.longitude] as [number, number],
    title: zone.name,
    status: "active" as const,
  }));

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Analytics"
        description="Revenue insights and performance metrics"
        actions={
          <div className="flex items-center gap-2">
            <Select value={period} onValueChange={setPeriod}>
              <SelectTrigger className="w-[140px]">
                <Calendar className="mr-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="quarter">This Quarter</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
          </div>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Total Revenue"
          value={formatCurrency(totalRevenue)}
          change={revenueGrowth}
          icon={DollarSign}
          trend="up"
        />
        <KpiCard
          title="Collection Rate"
          value={`${collectionRate.toFixed(1)}%`}
          change={5.2}
          icon={Target}
          trend="up"
        />
        <KpiCard
          title="Active Taxpayers"
          value={activeTaxpayers.toString()}
          change={8.3}
          icon={Users}
          trend="up"
        />
        <KpiCard
          title="Target Achievement"
          value={`${targetAchievement}%`}
          change={12.1}
          icon={TrendingUp}
          trend="up"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Revenue Trend</CardTitle>
                <CardDescription>Monthly revenue vs target comparison</CardDescription>
              </div>
              <Select defaultValue="revenue">
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="revenue">Revenue</SelectItem>
                  <SelectItem value="taxpayers">Taxpayers</SelectItem>
                  <SelectItem value="collections">Collections</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <RevenueChart data={monthlyData} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Zone Performance
            </CardTitle>
            <CardDescription>Collection progress by zone</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {zonePerformance.map((zone) => (
                <div key={zone.zone} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{zone.zone}</span>
                    <span className="text-muted-foreground">{zone.collection}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Progress value={zone.collection} className="flex-1" />
                    <Badge
                      variant={zone.collection >= 80 ? "default" : zone.collection >= 60 ? "secondary" : "destructive"}
                    >
                      {zone.collection >= 80 ? "On Track" : zone.collection >= 60 ? "At Risk" : "Behind"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Top Collectors
            </CardTitle>
            <CardDescription>Field agents with highest collections</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topCollectors.map((collector, index) => (
                <div key={collector.name} className="flex items-center gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{collector.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {collector.collections} collections
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        {formatCurrency(collector.amount)}
                      </span>
                      <div
                        className={`flex items-center gap-1 text-xs ${
                          collector.trend >= 0 ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {collector.trend >= 0 ? (
                          <ArrowUpRight className="h-3 w-3" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3" />
                        )}
                        {Math.abs(collector.trend)}%
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Geographic Distribution
                </CardTitle>
                <CardDescription>Revenue collection by zone</CardDescription>
              </div>
              <Select value={selectedZone} onValueChange={setSelectedZone}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Zones</SelectItem>
                  {mockZones.map((zone) => (
                    <SelectItem key={zone.id} value={zone.id}>
                      {zone.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <MapContainer
              height="350px"
              markers={zoneMarkers}
              showControls
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Quick Stats
            </CardTitle>
            <CardDescription>Key performance indicators</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Avg. Payment Amount</span>
                  <span className="font-medium">{formatCurrency(totalRevenue / Math.max(mockPayments.length, 1))}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Payment Success Rate</span>
                  <span className="font-medium">94.2%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">New Registrations</span>
                  <span className="font-medium">+45 this month</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Field Visits Completed</span>
                  <span className="font-medium">{completedVisits}</span>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-medium">Revenue by Payment Method</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-chart-1" />
                      <span>Mobile Money</span>
                    </div>
                    <span>45%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-chart-2" />
                      <span>Cash</span>
                    </div>
                    <span>32%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-chart-3" />
                      <span>Bank Transfer</span>
                    </div>
                    <span>18%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-chart-4" />
                      <span>Check</span>
                    </div>
                    <span>5%</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-medium">Center Performance</h4>
                <div className="space-y-2">
                  {mockCenters.slice(0, 3).map((center) => (
                    <div key={center.id} className="flex items-center justify-between text-sm">
                      <span className="truncate">{center.name}</span>
                      <Badge variant="outline">{Math.floor(Math.random() * 30) + 70}%</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Monthly Performance Summary</CardTitle>
          <CardDescription>Detailed breakdown of this month&apos;s metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="px-4 py-3 text-left font-medium">Metric</th>
                  <th className="px-4 py-3 text-right font-medium">Target</th>
                  <th className="px-4 py-3 text-right font-medium">Actual</th>
                  <th className="px-4 py-3 text-right font-medium">Achievement</th>
                  <th className="px-4 py-3 text-right font-medium">Trend</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="px-4 py-3 font-medium">Revenue Collection</td>
                  <td className="px-4 py-3 text-right">{formatCurrency(500000)}</td>
                  <td className="px-4 py-3 text-right">{formatCurrency(totalRevenue)}</td>
                  <td className="px-4 py-3 text-right">
                    <Badge variant={totalRevenue >= 500000 ? "default" : "secondary"}>
                      {((totalRevenue / 500000) * 100).toFixed(1)}%
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1 text-green-600">
                      <TrendingUp className="h-4 w-4" />
                      +12.5%
                    </div>
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="px-4 py-3 font-medium">New Taxpayers</td>
                  <td className="px-4 py-3 text-right">100</td>
                  <td className="px-4 py-3 text-right">87</td>
                  <td className="px-4 py-3 text-right">
                    <Badge variant="secondary">87%</Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1 text-green-600">
                      <TrendingUp className="h-4 w-4" />
                      +5.2%
                    </div>
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="px-4 py-3 font-medium">Field Visits</td>
                  <td className="px-4 py-3 text-right">200</td>
                  <td className="px-4 py-3 text-right">{completedVisits}</td>
                  <td className="px-4 py-3 text-right">
                    <Badge variant={completedVisits >= 200 ? "default" : "secondary"}>
                      {((completedVisits / 200) * 100).toFixed(1)}%
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1 text-red-600">
                      <TrendingDown className="h-4 w-4" />
                      -3.1%
                    </div>
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="px-4 py-3 font-medium">Payment Success Rate</td>
                  <td className="px-4 py-3 text-right">95%</td>
                  <td className="px-4 py-3 text-right">94.2%</td>
                  <td className="px-4 py-3 text-right">
                    <Badge variant="default">99.2%</Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1 text-green-600">
                      <TrendingUp className="h-4 w-4" />
                      +1.8%
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
