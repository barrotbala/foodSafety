import {
  LayoutDashboard, ClipboardList, FileCheck, BarChart3,
  Users, Settings, Bell, Search, ChevronDown, TrendingUp, TrendingDown
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell
} from "recharts";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: ClipboardList, label: "Forms", to: "/audit-form" },
  { icon: FileCheck, label: "Submissions" },
  { icon: BarChart3, label: "Reports", to: "/reports" },
  { icon: Users, label: "Users" },
  { icon: Settings, label: "Settings" },
];

const monthlyData = [
  { month: "Jul", completed: 85, total: 100 },
  { month: "Aug", completed: 92, total: 105 },
  { month: "Sep", completed: 78, total: 95 },
  { month: "Oct", completed: 110, total: 115 },
  { month: "Nov", completed: 95, total: 108 },
  { month: "Dec", completed: 102, total: 110 },
  { month: "Jan", completed: 120, total: 125 },
];

const complianceData = [
  { month: "Jul", score: 87 },
  { month: "Aug", score: 89 },
  { month: "Sep", score: 85 },
  { month: "Oct", score: 91 },
  { month: "Nov", score: 93 },
  { month: "Dec", score: 90 },
  { month: "Jan", score: 94 },
];

const deptData = [
  { name: "Production", value: 95 },
  { name: "Packaging", value: 88 },
  { name: "Storage", value: 92 },
  { name: "Shipping", value: 85 },
];

const COLORS = ["hsl(170,50%,40%)", "hsl(215,70%,28%)", "hsl(38,92%,50%)", "hsl(210,15%,60%)"];

const recentSubmissions = [
  { form: "Daily Hygiene Check", dept: "Production", status: "Completed", date: "Mar 5, 2026", user: "Sarah K." },
  { form: "Temperature Log", dept: "Storage", status: "Pending", date: "Mar 5, 2026", user: "Mike R." },
  { form: "Equipment Sanitation", dept: "Packaging", status: "Completed", date: "Mar 4, 2026", user: "Lisa T." },
  { form: "Pest Control Review", dept: "Facility", status: "Overdue", date: "Mar 3, 2026", user: "John D." },
  { form: "Allergen Control Audit", dept: "Production", status: "Completed", date: "Mar 3, 2026", user: "Amy W." },
];

const DashboardPage = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside className={`${sidebarCollapsed ? "w-16" : "w-56"} bg-sidebar text-sidebar-foreground flex flex-col transition-all duration-200 shrink-0`}>
        <div className="h-16 flex items-center px-4 border-b border-sidebar-border">
          {!sidebarCollapsed && <span className="font-semibold text-sm">SafeComply</span>}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="ml-auto p-1 rounded hover:bg-sidebar-accent text-sidebar-foreground/60"
          >
            <ChevronDown className={`h-4 w-4 transition-transform ${sidebarCollapsed ? "rotate-90" : "-rotate-90"}`} />
          </button>
        </div>
        <nav className="flex-1 py-4 space-y-1 px-2">
          {sidebarItems.map((item) => {
            const content = (
              <div
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm cursor-pointer transition-colors ${
                  item.active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                }`}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {!sidebarCollapsed && <span>{item.label}</span>}
              </div>
            );
            return item.to ? (
              <Link key={item.label} to={item.to}>{content}</Link>
            ) : (
              <div key={item.label}>{content}</div>
            );
          })}
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 bg-card border-b flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input className="pl-9 pr-4 py-2 text-sm rounded-md border bg-background w-64" placeholder="Search audits, forms..." />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-md hover:bg-secondary">
              <Bell className="h-4 w-4 text-muted-foreground" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-destructive"></span>
            </button>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-medium">
                JD
              </div>
              <span className="text-sm font-medium">John Doe</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-sm text-muted-foreground">Overview of compliance monitoring activities</p>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { label: "Total Audits", value: "1,247", change: "+12%", trend: "up", icon: ClipboardList },
              { label: "Completed", value: "1,089", change: "+8%", trend: "up", icon: FileCheck },
              { label: "Pending", value: "124", change: "-5%", trend: "down", icon: BarChart3 },
              { label: "Overdue", value: "34", change: "+2", trend: "up", icon: Bell },
            ].map((s) => (
              <Card key={s.label}>
                <CardContent className="pt-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">{s.label}</span>
                    <s.icon className="h-4 w-4 text-muted-foreground/50" />
                  </div>
                  <div className="text-2xl font-bold">{s.value}</div>
                  <div className={`flex items-center gap-1 text-xs mt-1 ${s.label === "Overdue" ? "text-destructive" : s.trend === "up" ? "text-success" : "text-accent"}`}>
                    {s.trend === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {s.change} vs last month
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold">Monthly Audit Completion</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(210,15%,88%)" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="completed" fill="hsl(170,50%,40%)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="total" fill="hsl(210,15%,85%)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold">Compliance Score Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={complianceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(210,15%,88%)" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis domain={[80, 100]} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="score" stroke="hsl(215,70%,28%)" strokeWidth={2} dot={{ fill: "hsl(215,70%,28%)", r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Bottom Row */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Department Performance */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold">Department Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {deptData.map((d, i) => (
                    <div key={d.name}>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{d.name}</span>
                        <span className="font-medium">{d.value}%</span>
                      </div>
                      <Progress value={d.value} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Submissions */}
            <Card className="lg:col-span-2">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-semibold">Recent Submissions</CardTitle>
                  <Button variant="ghost" size="sm" className="text-xs">View All</Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left pb-2 font-medium text-muted-foreground">Form</th>
                        <th className="text-left pb-2 font-medium text-muted-foreground">Dept</th>
                        <th className="text-left pb-2 font-medium text-muted-foreground">Status</th>
                        <th className="text-left pb-2 font-medium text-muted-foreground">Date</th>
                        <th className="text-left pb-2 font-medium text-muted-foreground">User</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentSubmissions.map((r, i) => (
                        <tr key={i} className="border-b last:border-0">
                          <td className="py-2.5">{r.form}</td>
                          <td className="py-2.5 text-muted-foreground">{r.dept}</td>
                          <td className="py-2.5">
                            <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                              r.status === "Completed" ? "bg-success/10 text-success" :
                              r.status === "Pending" ? "bg-warning/10 text-warning" :
                              "bg-destructive/10 text-destructive"
                            }`}>
                              {r.status}
                            </span>
                          </td>
                          <td className="py-2.5 text-muted-foreground">{r.date}</td>
                          <td className="py-2.5">{r.user}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;
