
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 px-6 py-12 text-slate-300">

      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

        <div>
          <h2 className="text-2xl font-bold text-white">
            CareerPilot AI
          </h2>

          <p className="mt-4 text-sm leading-relaxed">
            An AI-powered career development platform
            for students, graduates and job seekers.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3 text-sm">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/login">Login</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">
            Connect With Us
          </h3>

          <div className="flex flex-wrap gap-4 text-sm">
            <a
              href="https://github.com/piro978/CareerPilot-AI"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <span>LinkedIn</span>
            <span>Instagram</span>
          </div>
        </div>

      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-slate-700 pt-6 text-center text-sm">
        © 2027 CareerPilot AI. All rights reserved.
      </div>

    </footer>
  );
}
