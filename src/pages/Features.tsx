import {
  Users, ClipboardList, FileCheck, PenTool, Activity,
  BarChart3, FileText, Settings, CheckCircle2, ArrowRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const features = [
  {
    icon: Users,
    title: "User Management",
    desc: "Manage auditors, supervisors, and admins with role-based access control. Assign team members to specific departments and audit types.",
    details: ["Role-based permissions", "Department assignment", "Activity logging", "SSO support"],
  },
  {
    icon: ClipboardList,
    title: "Audit Forms Management",
    desc: "Create and manage dynamic audit forms with support for 1000+ questions, conditional logic, and collapsible sections.",
    details: ["Drag-and-drop builder", "Conditional logic", "Template library", "Version control"],
  },
  {
    icon: FileCheck,
    title: "Form Submission Workflow",
    desc: "Multi-step submission process with draft saving, review stages, and approval workflows.",
    details: ["Auto-save drafts", "Multi-level approval", "Status tracking", "Notifications"],
  },
  {
    icon: PenTool,
    title: "Electronic Signatures",
    desc: "Legally compliant electronic signatures with timestamp verification and certificate generation.",
    details: ["Touch/mouse signing", "Timestamp verification", "Certificate export", "Audit history"],
  },
  {
    icon: Activity,
    title: "Audit Trail System",
    desc: "Complete traceability of every action taken in the system with immutable audit logs.",
    details: ["Immutable logs", "User tracking", "Change history", "Export capability"],
  },
  {
    icon: BarChart3,
    title: "Dashboard Analytics",
    desc: "Real-time dashboards with compliance scores, trends, and department performance metrics.",
    details: ["Custom KPIs", "Trend analysis", "Dept. comparison", "Real-time data"],
  },
  {
    icon: FileText,
    title: "Reporting System",
    desc: "Generate comprehensive compliance reports with export to PDF, Excel, and scheduled delivery.",
    details: ["PDF & Excel export", "Scheduled reports", "Custom templates", "Data filtering"],
  },
  {
    icon: Settings,
    title: "System Configuration",
    desc: "Flexible configuration for audit types, departments, scoring systems, and notification rules.",
    details: ["Custom workflows", "Scoring rules", "Email templates", "API access"],
  },
];

const FeaturesPage = () => {
  return (
    <>
      <section className="bg-primary">
        <div className="container py-16 md:py-20">
          <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-3">
            Platform Features
          </h1>
          <p className="text-primary-foreground/70 max-w-2xl text-lg">
            A comprehensive suite of tools designed for enterprise food safety and compliance management.
          </p>
        </div>
      </section>

      <section className="container py-16">
        <div className="grid gap-8">
          {features.map((f, i) => (
            <Card key={f.title} className="overflow-hidden">
              <div className={`md:flex ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                <CardHeader className="md:w-2/3">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center">
                      <f.icon className="h-5 w-5 text-accent" />
                    </div>
                    <CardTitle className="text-xl">{f.title}</CardTitle>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {f.details.map((d) => (
                      <span key={d} className="inline-flex items-center gap-1.5 text-xs bg-secondary rounded-full px-3 py-1">
                        <CheckCircle2 className="h-3 w-3 text-accent" />
                        {d}
                      </span>
                    ))}
                  </div>
                </CardHeader>
                <CardContent className="md:w-1/3 flex items-center justify-center p-6">
                  <div className="w-full h-32 rounded-lg bg-muted/50 flex items-center justify-center">
                    <f.icon className="h-8 w-8 text-muted-foreground/30" />
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-primary">
        <div className="container py-16 text-center">
          <h2 className="text-2xl font-bold text-primary-foreground mb-3">
            Ready to modernize your compliance workflow?
          </h2>
          <p className="text-primary-foreground/70 mb-6">See SafeComply in action with a personalized demo.</p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/#demo">Request Demo <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </>
  );
};

export default FeaturesPage;
