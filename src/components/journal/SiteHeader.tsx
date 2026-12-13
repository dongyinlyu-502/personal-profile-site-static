"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, Mountain, X } from "lucide-react";
import { sections } from "@/lib/sections";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="bound bar">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Mountain size={28} strokeWidth={1.7} />
          Dongyin Lyu
        </Link>
        <nav className={open ? "expanded" : ""} aria-label="主导航">
          {sections.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              aria-current={pathname.startsWith(s.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {s.label}
            </Link>
          ))}
          <Link href="/cv" onClick={() => setOpen(false)}>
            简历
            <ArrowUpRight size={14} />
          </Link>
        </nav>
        <button className="mobileMenu" aria-label="菜单" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
