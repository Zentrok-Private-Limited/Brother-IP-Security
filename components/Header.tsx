"use client";

import { useState } from "react";
import { Menu, Shield, X } from "lucide-react";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#plans" },
  { label: "FAQ", href: "#faq" },
  { label: "Support", href: "#support" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative flex h-10 w-10 items-center justify-center">
            <svg
              viewBox="0 0 40 40"
              className="h-10 w-10"
              aria-label="Brother IP Security Authorized Logo"
              role="img"
            >
              <circle cx="20" cy="20" r="19" fill="#0096D6" />
              <path
                d="M14 11h5.5c3.2 0 5.3 1.7 5.3 4.3 0 1.6-.8 2.9-2.2 3.6 1.8.6 2.9 2.1 2.9 4.1 0 2.9-2.3 4.8-5.8 4.8H14V11zm3.1 6.8h2.1c1.5 0 2.4-.7 2.4-1.9s-.9-1.9-2.4-1.9h-2.1v3.8zm0 7h2.4c1.7 0 2.7-.8 2.7-2.2 0-1.4-1-2.2-2.7-2.2h-2.4v4.4z"
                fill="#FFFFFF"
              />
            </svg>
          </div>
          <div className="leading-tight">
            <h2 className="text-sm font-bold text-slate-900 tracking-tight">
              BROTHER IP SECURITY
            </h2>
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
              Authorized Partner
            </p>
          </div>
        </a>

        <nav className="hidden gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0096D6]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#plans"
            className="hidden sm:flex items-center gap-2 bg-[#0096D6] px-5 py-2.5 text-xs font-semibold tracking-wide uppercase text-white transition-colors hover:bg-[#007cb2]"
          >
            <Shield className="h-3.5 w-3.5" />
            Secure Assets
          </a>

          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex items-center justify-center p-2 text-slate-600 hover:text-slate-900 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-b border-slate-200 bg-white px-6 py-4 shadow-sm lg:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-sm font-medium text-slate-600 transition-colors hover:text-[#0096D6]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#plans"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex sm:hidden items-center justify-center gap-2 bg-[#0096D6] py-3 text-xs font-semibold tracking-wide uppercase text-white transition-colors hover:bg-[#007cb2]"
            >
              <Shield className="h-3.5 w-3.5" />
              Secure Assets
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
