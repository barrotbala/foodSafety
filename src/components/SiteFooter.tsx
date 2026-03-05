import { Shield } from "lucide-react";
import { Link } from "react-router-dom";

export function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="container py-12 grid gap-8 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 font-semibold text-primary mb-3">
            <Shield className="h-5 w-5" />
            <span>SafeComply</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            Enterprise food safety & compliance monitoring platform.
          </p>
        </div>
        <div>
          <h4 className="font-medium text-sm mb-3">Product</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/features" className="hover:text-foreground">Features</Link></li>
            <li><Link to="/dashboard" className="hover:text-foreground">Dashboard</Link></li>
            <li><Link to="/reports" className="hover:text-foreground">Reports</Link></li>
            <li><Link to="/security" className="hover:text-foreground">Security</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium text-sm mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-foreground">About</a></li>
            <li><a href="#" className="hover:text-foreground">Careers</a></li>
            <li><a href="#" className="hover:text-foreground">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium text-sm mb-3">Legal</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-foreground">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-foreground">Terms of Service</a></li>
            <li><a href="#" className="hover:text-foreground">Cookie Policy</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container py-4 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} SafeComply. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
