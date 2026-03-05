import {
  Lock, Shield, Key, FileText, HardDrive, Globe, CheckCircle2, Server, Eye
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const features = [
  {
    icon: Key,
    title: "JWT Authentication",
    desc: "Industry-standard JSON Web Token authentication with automatic token rotation and secure session management.",
  },
  {
    icon: Shield,
    title: "Role-Based Access Control",
    desc: "Granular permission system with predefined roles (Admin, Auditor, Supervisor, Viewer) and custom role creation.",
  },
  {
    icon: Lock,
    title: "Encrypted Data Storage",
    desc: "AES-256 encryption at rest and TLS 1.3 encryption in transit for all data and file storage.",
  },
  {
    icon: FileText,
    title: "Comprehensive Audit Logging",
    desc: "Immutable audit trail capturing every user action, data modification, and system event with timestamps.",
  },
  {
    icon: HardDrive,
    title: "Secure File Storage",
    desc: "Encrypted cloud storage for uploaded photos, documents, and digital signatures with access controls.",
  },
  {
    icon: Globe,
    title: "HTTPS Everywhere",
    desc: "All communications encrypted via HTTPS with HSTS headers and certificate pinning.",
  },
  {
    icon: Server,
    title: "Infrastructure Security",
    desc: "Hosted on SOC 2 Type II certified infrastructure with automated backups and disaster recovery.",
  },
  {
    icon: Eye,
    title: "Data Privacy",
    desc: "GDPR and CCPA compliant data handling with data residency options and right-to-erasure support.",
  },
];

const certifications = [
  "SOC 2 Type II Aligned",
  "GDPR Compliant",
  "ISO 27001 Ready",
  "HIPAA Compatible",
  "FDA 21 CFR Part 11",
  "PCI DSS Level 1",
];

const SecurityPage = () => {
  return (
    <>
      <section className="bg-primary">
        <div className="container py-16 md:py-20">
          <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-3">
            Enterprise Security
          </h1>
          <p className="text-primary-foreground/70 max-w-2xl text-lg">
            Built with security-first architecture to protect your compliance data and meet regulatory requirements.
          </p>
        </div>
      </section>

      <section className="container py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {features.map((f) => (
            <Card key={f.title}>
              <CardContent className="pt-6 flex gap-4">
                <div className="h-10 w-10 shrink-0 rounded-lg bg-accent/10 flex items-center justify-center">
                  <f.icon className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-secondary/50">
        <div className="container py-16 text-center">
          <h2 className="text-2xl font-bold mb-8">Compliance & Certifications</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {certifications.map((c) => (
              <div key={c} className="flex items-center gap-2 bg-card rounded-lg border p-4">
                <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />
                <span className="text-sm font-medium">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-16 text-center">
        <h2 className="text-2xl font-bold mb-3">Have Security Questions?</h2>
        <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
          Our security team is available to answer questions and provide detailed documentation for your compliance review.
        </p>
        <div className="flex justify-center gap-3">
          <Button asChild>
            <Link to="/#demo">Contact Security Team</Link>
          </Button>
          <Button variant="outline">Download Security Whitepaper</Button>
        </div>
      </section>
    </>
  );
};

export default SecurityPage;
