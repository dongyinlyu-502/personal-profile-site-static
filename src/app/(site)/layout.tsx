import { Mail } from "lucide-react";
import SiteHeader from "@/components/journal/SiteHeader";
import { journal } from "@/lib/content";
import "./journal.css";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="journal">
      <SiteHeader />
      <main>{children}</main>
      <footer className="bound endnote">
        <a href={`mailto:${journal.email}`}>
          <Mail size={17} />
          {journal.email}
        </a>
        <span>{`© ${new Date().getFullYear()} 吕东银`}</span>
      </footer>
    </div>
  );
}
