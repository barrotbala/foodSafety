import { useState } from "react";
import { FileText, Download, Filter, Calendar, Building2, ClipboardList, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const reports = [
  { id: 1, name: "Monthly Compliance Summary - Feb 2026", type: "Compliance", dept: "All", date: "Mar 1, 2026", score: 94 },
  { id: 2, name: "Daily Hygiene Audit Report", type: "Hygiene", dept: "Production", date: "Mar 5, 2026", score: 97 },
  { id: 3, name: "Temperature Control Log", type: "Temperature", dept: "Storage", date: "Mar 5, 2026", score: 91 },
  { id: 4, name: "Equipment Sanitation Report", type: "Sanitation", dept: "Packaging", date: "Mar 4, 2026", score: 88 },
  { id: 5, name: "Pest Control Inspection", type: "Pest Control", dept: "Facility", date: "Mar 3, 2026", score: 100 },
  { id: 6, name: "Allergen Management Audit", type: "Allergens", dept: "Production", date: "Mar 2, 2026", score: 85 },
  { id: 7, name: "Quarterly Compliance Review - Q1", type: "Compliance", dept: "All", date: "Mar 1, 2026", score: 92 },
  { id: 8, name: "Staff Training Verification", type: "Training", dept: "All", date: "Feb 28, 2026", score: 96 },
];

const ReportsPage = () => {
  const [typeFilter, setTypeFilter] = useState("All");
  const [deptFilter, setDeptFilter] = useState("All");

  const types = ["All", ...new Set(reports.map((r) => r.type))];
  const depts = ["All", ...new Set(reports.map((r) => r.dept))];

  const filtered = reports.filter(
    (r) => (typeFilter === "All" || r.type === typeFilter) && (deptFilter === "All" || r.dept === deptFilter)
  );

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-card border-b">
        <div className="container flex items-center h-14 gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/dashboard"><ArrowLeft className="h-4 w-4 mr-1" /> Dashboard</Link>
          </Button>
          <span className="text-sm font-semibold">Reports</span>
        </div>
      </header>

      <div className="container py-6">
        {/* Summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Total Reports", value: "156", icon: FileText },
            { label: "This Month", value: "23", icon: Calendar },
            { label: "Avg. Score", value: "93%", icon: ClipboardList },
            { label: "Departments", value: "8", icon: Building2 },
          ].map((s) => (
            <Card key={s.label}>
              <CardContent className="pt-5">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-muted-foreground">{s.label}</span>
                  <s.icon className="h-4 w-4 text-muted-foreground/50" />
                </div>
                <div className="text-2xl font-bold">{s.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="pt-5">
            <div className="flex flex-wrap gap-4 items-end">
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Audit Type</label>
                <select
                  className="rounded-md border bg-background px-3 py-2 text-sm"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                >
                  {types.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Department</label>
                <select
                  className="rounded-md border bg-background px-3 py-2 text-sm"
                  value={deptFilter}
                  onChange={(e) => setDeptFilter(e.target.value)}
                >
                  {depts.map((d) => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Date Range</label>
                <input type="date" className="rounded-md border bg-background px-3 py-2 text-sm" />
              </div>
              <div className="ml-auto flex gap-2">
                <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-1" /> Export PDF</Button>
                <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-1" /> Export Excel</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Table */}
        <Card>
          <CardContent className="pt-5">
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left pb-3 font-medium text-muted-foreground">Report Name</th>
                    <th className="text-left pb-3 font-medium text-muted-foreground">Type</th>
                    <th className="text-left pb-3 font-medium text-muted-foreground">Department</th>
                    <th className="text-left pb-3 font-medium text-muted-foreground">Date</th>
                    <th className="text-left pb-3 font-medium text-muted-foreground">Score</th>
                    <th className="text-right pb-3 font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((r) => (
                    <tr key={r.id} className="border-b last:border-0 hover:bg-muted/30">
                      <td className="py-3 font-medium">{r.name}</td>
                      <td className="py-3 text-muted-foreground">{r.type}</td>
                      <td className="py-3 text-muted-foreground">{r.dept}</td>
                      <td className="py-3 text-muted-foreground">{r.date}</td>
                      <td className="py-3">
                        <span className={`font-medium ${r.score >= 90 ? "text-success" : r.score >= 80 ? "text-warning" : "text-destructive"}`}>
                          {r.score}%
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <Button variant="ghost" size="sm">View</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ReportsPage;
