import {
  Shield, FileCheck, ClipboardList, BarChart3, ArrowRight,
  CheckCircle2, Users, PenTool, Activity, Lock, Cloud, Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

const benefits = [
  { icon: FileCheck, title: "Digital Audit Forms", desc: "Replace paper checklists with dynamic digital forms supporting 1000+ questions." },
  { icon: BarChart3, title: "Real-Time Dashboards", desc: "Monitor compliance scores, audit completion rates, and department performance." },
  { icon: PenTool, title: "Electronic Signatures", desc: "Legally binding e-signatures with timestamp and user verification." },
  { icon: Activity, title: "Audit Trail", desc: "Complete history of every action for full regulatory traceability." },
  { icon: Cloud, title: "Automated Reports", desc: "Generate compliance reports in PDF and Excel with one click." },
  { icon: Lock, title: "Enterprise Security", desc: "Role-based access, encrypted data, and SOC 2 aligned infrastructure." },
];

const steps = [
  { num: "01", title: "Configure Forms", desc: "Set up digital audit templates with your compliance requirements." },
  { num: "02", title: "Conduct Audits", desc: "Staff complete forms on tablets or laptops with offline support." },
  { num: "03", title: "Review & Sign", desc: "Supervisors review submissions and apply electronic signatures." },
  { num: "04", title: "Generate Reports", desc: "Automated compliance reports with trend analysis and exports." },
];

const modules = [
  { icon: Users, title: "User Management", desc: "Role-based access for auditors, supervisors, and administrators." },
  { icon: ClipboardList, title: "Form Builder", desc: "Drag-and-drop form creation with conditional logic." },
  { icon: FileCheck, title: "Submission Workflow", desc: "Multi-step approval workflows with notifications." },
  { icon: BarChart3, title: "Analytics Engine", desc: "Advanced analytics with custom dashboards and KPIs." },
  { icon: Shield, title: "Compliance Hub", desc: "Centralized compliance tracking across all departments." },
  { icon: Zap, title: "Integrations", desc: "Connect with ERP, LIMS, and other enterprise systems." },
];

const Index = () => {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary">
        <div className="container py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-1 text-xs text-primary-foreground/80 mb-6">
              <Shield className="h-3.5 w-3.5" /> Enterprise Food Safety Platform
            </div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-primary-foreground leading-tight mb-5">
              Digitize Food Safety &<br />Compliance Monitoring
            </h1>
            <p className="text-lg text-primary-foreground/75 mb-8 max-w-2xl leading-relaxed">
              Transform paper-based audit forms into a secure digital system with automated reporting, electronic signatures, and real-time compliance tracking.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" variant="secondary" asChild>
                <a href="#demo">Request Demo</a>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <Link to="/features">View Features <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b bg-card">
        <div className="container py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { val: "500+", label: "Companies" },
            { val: "2M+", label: "Audits Completed" },
            { val: "99.9%", label: "Uptime" },
            { val: "50+", label: "Countries" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-2xl md:text-3xl font-bold text-primary">{s.val}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="container py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Key Benefits</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Everything you need to manage food safety compliance in one platform.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <Card key={b.title} className="group hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <b.icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="font-semibold mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-secondary/50">
        <div className="container py-16 md:py-24">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">How It Works</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Get started in four simple steps.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-4">
            {steps.map((s) => (
              <div key={s.num} className="relative">
                <div className="text-4xl font-bold text-primary/10 mb-2">{s.num}</div>
                <h3 className="font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="container py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">System Modules</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A comprehensive suite of tools built for enterprise compliance.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <Card key={m.title}>
              <CardContent className="pt-6 flex gap-4">
                <div className="h-10 w-10 shrink-0 rounded-lg bg-primary/5 flex items-center justify-center">
                  <m.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{m.title}</h3>
                  <p className="text-sm text-muted-foreground">{m.desc}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="bg-primary">
        <div className="container py-16 md:py-24 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-3">
            Powerful Dashboard Analytics
          </h2>
          <p className="text-primary-foreground/70 max-w-xl mx-auto mb-8">
            Get a real-time overview of your compliance status across all departments and facilities.
          </p>
          <div className="bg-card rounded-xl shadow-2xl p-6 max-w-4xl mx-auto">
            <div className="grid grid-cols-4 gap-4 mb-6">
              {[
                { label: "Total Audits", val: "1,247", color: "text-primary" },
                { label: "Completed", val: "1,089", color: "text-success" },
                { label: "Pending", val: "124", color: "text-warning" },
                { label: "Overdue", val: "34", color: "text-destructive" },
              ].map((w) => (
                <div key={w.label} className="rounded-lg bg-muted/50 p-3">
                  <div className={`text-xl font-bold ${w.color}`}>{w.val}</div>
                  <div className="text-xs text-muted-foreground">{w.label}</div>
                </div>
              ))}
            </div>
            <div className="h-40 rounded-lg bg-muted/30 flex items-center justify-center text-muted-foreground text-sm">
              <Link to="/dashboard" className="flex items-center gap-2 hover:text-primary transition-colors">
                <BarChart3 className="h-5 w-5" />
                View Full Dashboard →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="container py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Enterprise-Grade Security</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Built to meet the strictest compliance and data protection requirements.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3 max-w-3xl mx-auto">
          {[
            { icon: Lock, label: "SOC 2 Aligned" },
            { icon: Shield, label: "GDPR Compliant" },
            { icon: CheckCircle2, label: "ISO 27001 Ready" },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-3 rounded-lg border p-4">
              <s.icon className="h-5 w-5 text-accent" />
              <span className="font-medium text-sm">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA / Demo */}
      <section id="demo" className="bg-secondary/50">
        <div className="container py-16 md:py-24">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Ready to Get Started?</h2>
            <p className="text-muted-foreground mb-8">
              Schedule a personalized demo to see how SafeComply can transform your food safety compliance workflows.
            </p>
            <div className="bg-card rounded-xl border p-6 space-y-4">
              <input className="w-full rounded-md border bg-background px-3 py-2 text-sm" placeholder="Full Name" />
              <input className="w-full rounded-md border bg-background px-3 py-2 text-sm" placeholder="Work Email" />
              <input className="w-full rounded-md border bg-background px-3 py-2 text-sm" placeholder="Company" />
              <Button className="w-full">Request Demo</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;
