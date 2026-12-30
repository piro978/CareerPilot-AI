
"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "Features", href: "/#features" },
    { name: "About", href: "/about" },
    { name: "Dashboard", href: "/dashboard" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b bg-white border-slate-200">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-6 py-5">
        <Link href="/" className="text-2xl font-bold text-blue-700">
          CareerPilot AI
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-medium text-slate-600 hover:text-blue-600"
            >
              {link.name}
            </Link>
          ))}

          <Link
            href="/login"
            className="rounded-lg bg-blue-600 px-6 py-3 text-white"
          >
            Login
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="text-2xl md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>

        {open && (
          <div className="mt-5 flex w-full flex-col gap-4 md:hidden">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-blue-600 p-3 text-center text-white"
            >
              Login
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
