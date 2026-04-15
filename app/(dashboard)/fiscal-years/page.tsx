"use client";

import { useState } from "react";
import {
  Calendar,
  Download,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  Lock,
  DollarSign,
  Target,
  TrendingUp,
  MoreHorizontal,
  Edit,
  Trash2,
  Archive,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/layout/page-header";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { Modal, ModalHeader, ModalTitle, ModalDescription, ModalFooter } from "@/components/ui/modal";
import { Label } from "@/components/ui/label";
import { mockFiscalYears } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/format";
import type { FiscalYear } from "@/types";

export default function FiscalYearsPage() {
  const [fiscalYears] = useState<FiscalYear[]>(mockFiscalYears);
  const [searchTerm, setSearchTerm] = useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState<FiscalYear | null>(null);

  const filteredYears = fiscalYears.filter((fy) =>
    fy.year.toString().includes(searchTerm)
  );

  const activeYear = fiscalYears.find((fy) => fy.isActive);
  const totalRevenue = fiscalYears.reduce((sum, fy) => sum + fy.totalRevenue, 0);
  const totalTarget = fiscalYears.reduce((sum, fy) => sum + fy.targetRevenue, 0);
  const overallAchievement = totalTarget > 0 ? (totalRevenue / totalTarget) * 100 : 0;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Annees Fiscales"
        description="Gestion des exercices fiscaux et objectifs de revenus"
        breadcrumbs={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Annees Fiscales' },
        ]}
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Exporter
            </Button>
            <Button size="sm" onClick={() => setIsCreateModalOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Nouvelle Annee
            </Button>
          </div>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Annee Active"
          value={activeYear?.year.toString() || "N/A"}
          change={0}
          icon={Calendar}
          trend="neutral"
        />
        <KpiCard
          title="Revenus Totaux"
          value={formatCurrency(totalRevenue)}
          change={12.5}
          icon={DollarSign}
          trend="up"
        />
        <KpiCard
          title="Objectif Total"
          value={formatCurrency(totalTarget)}
          change={5.2}
          icon={Target}
          trend="up"
        />
        <KpiCard
          title="Taux Global"
          value={`${overallAchievement.toFixed(1)}%`}
          change={8.3}
          icon={TrendingUp}
          trend="up"
        />
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Exercices Fiscaux
            </CardTitle>
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par annee..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredYears.map((fy) => {
              const achievement = fy.targetRevenue > 0 
                ? (fy.totalRevenue / fy.targetRevenue) * 100 
                : 0;
              
              return (
                <Card key={fy.id} className={fy.isActive ? 'ring-2 ring-primary' : ''}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-2xl">{fy.year}</CardTitle>
                        {fy.isActive && (
                          <Badge variant="default" className="gap-1">
                            <CheckCircle2 className="h-3 w-3" />
                            Actif
                          </Badge>
                        )}
                        {fy.isClosed && (
                          <Badge variant="secondary" className="gap-1">
                            <Lock className="h-3 w-3" />
                            Cloture
                          </Badge>
                        )}
                        {!fy.isActive && !fy.isClosed && (
                          <Badge variant="outline" className="gap-1">
                            <Clock className="h-3 w-3" />
                            En attente
                          </Badge>
                        )}
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => setSelectedYear(fy)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Modifier
                          </DropdownMenuItem>
                          {!fy.isClosed && (
                            <DropdownMenuItem>
                              <Archive className="mr-2 h-4 w-4" />
                              Cloturer
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Supprimer
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      {formatDate(fy.startDate)} - {formatDate(fy.endDate)}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Progression</span>
                        <span className="font-medium">{achievement.toFixed(1)}%</span>
                      </div>
                      <Progress value={Math.min(achievement, 100)} />
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div>
                        <p className="text-xs text-muted-foreground">Revenus</p>
                        <p className="font-semibold">{formatCurrency(fy.totalRevenue)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Objectif</p>
                        <p className="font-semibold">{formatCurrency(fy.targetRevenue)}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredYears.length === 0 && (
            <div className="py-12 text-center text-muted-foreground">
              Aucune annee fiscale trouvee.
            </div>
          )}
        </CardContent>
      </Card>

      <Modal open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <ModalHeader>
          <ModalTitle>Nouvelle Annee Fiscale</ModalTitle>
          <ModalDescription>Creer un nouvel exercice fiscal.</ModalDescription>
        </ModalHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="year">Annee</Label>
            <Input id="year" type="number" placeholder="2025" min="2020" max="2030" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="startDate">Date de debut</Label>
              <Input id="startDate" type="date" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="endDate">Date de fin</Label>
              <Input id="endDate" type="date" />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="targetRevenue">Objectif de revenus (MGA)</Label>
            <Input id="targetRevenue" type="number" placeholder="500000000000" />
          </div>
        </div>
        <ModalFooter>
          <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
            Annuler
          </Button>
          <Button onClick={() => setIsCreateModalOpen(false)}>Creer</Button>
        </ModalFooter>
      </Modal>

      <Modal open={!!selectedYear} onOpenChange={() => setSelectedYear(null)}>
        {selectedYear && (
          <>
            <ModalHeader>
              <ModalTitle>Modifier Annee Fiscale {selectedYear.year}</ModalTitle>
              <ModalDescription>Modifier les parametres de l&apos;exercice fiscal.</ModalDescription>
            </ModalHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="editStartDate">Date de debut</Label>
                  <Input 
                    id="editStartDate" 
                    type="date" 
                    defaultValue={selectedYear.startDate} 
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="editEndDate">Date de fin</Label>
                  <Input 
                    id="editEndDate" 
                    type="date" 
                    defaultValue={selectedYear.endDate} 
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="editTargetRevenue">Objectif de revenus (MGA)</Label>
                <Input 
                  id="editTargetRevenue" 
                  type="number" 
                  defaultValue={selectedYear.targetRevenue} 
                />
              </div>
              <div className="rounded-lg bg-muted p-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Revenus actuels</p>
                    <p className="font-semibold">{formatCurrency(selectedYear.totalRevenue)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Taux de realisation</p>
                    <p className="font-semibold">
                      {((selectedYear.totalRevenue / selectedYear.targetRevenue) * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <ModalFooter>
              <Button variant="outline" onClick={() => setSelectedYear(null)}>
                Annuler
              </Button>
              <Button onClick={() => setSelectedYear(null)}>Enregistrer</Button>
            </ModalFooter>
          </>
        )}
      </Modal>
    </div>
  );
}
