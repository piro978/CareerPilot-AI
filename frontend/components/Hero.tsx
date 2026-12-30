
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-100 px-6 py-24 text-center md:py-32">
      <div className="mx-auto max-w-5xl">

        <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
          Your AI-Powered Career Companion
        </span>

        <h1 className="mt-8 text-4xl font-extrabold text-slate-900 md:text-6xl">
          Build Your Career
          <span className="text-blue-600"> with AI</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
          Improve your resume, prepare for interviews,
          track job applications and take the next step
          towards your dream career.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

          <Link
            href="/login"
            className="rounded-lg bg-blue-600 px-8 py-4 font-semibold text-white hover:bg-blue-700"
          >
            Get Started
          </Link>

          <Link
            href="/#features"
            className="rounded-lg border border-blue-600 bg-white px-8 py-4 font-semibold text-blue-600"
          >
            Explore Features
          </Link>

        </div>
      </div>
    </section>
  );
}
