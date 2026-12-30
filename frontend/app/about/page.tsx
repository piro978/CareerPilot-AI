
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import FeatureCard from "../../components/FeatureCard";

export default function About() {
  return (
    <div className="flex min-h-screen flex-col">

      <Navbar />

      <main className="flex-1">

        <section className="bg-gradient-to-br from-blue-50 to-indigo-100 px-6 py-20 text-center">

          <h1 className="text-4xl font-bold text-slate-900 md:text-5xl">
            About CareerPilot AI
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-600">
            CareerPilot AI is a career development platform
            designed to help students, fresh graduates
            and job seekers prepare for professional
            opportunities using artificial intelligence.
          </p>

        </section>

        <section className="mx-auto max-w-7xl px-6 py-16">

          <div className="grid gap-8 md:grid-cols-2">

            <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">

              <h2 className="text-2xl font-bold text-blue-600">
                Our Mission
              </h2>

              <p className="mt-4 leading-relaxed text-slate-600">
                To simplify career preparation by providing
                resume feedback, interview preparation
                and job application management in one platform.
              </p>

            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">

              <h2 className="text-2xl font-bold text-blue-600">
                Our Vision
              </h2>

              <p className="mt-4 leading-relaxed text-slate-600">
                To make intelligent career guidance
                accessible to students and job seekers,
                helping them achieve their professional goals.
              </p>

            </div>

          </div>

          <h2 className="mb-10 mt-16 text-center text-3xl font-bold">
            Who Is It For?
          </h2>

          <div className="grid gap-6 md:grid-cols-3">

            <FeatureCard
              title="College Students"
              description="Prepare for internships, campus placements and technical interviews."
              icon="🎓"
            />

            <FeatureCard
              title="Fresh Graduates"
              description="Build professional resumes and explore suitable career opportunities."
              icon="📚"
            />

            <FeatureCard
              title="Job Seekers"
              description="Manage applications and improve interview preparation."
              icon="💼"
            />

          </div>

        </section>

      </main>

      <Footer />

    </div>
  );
}
