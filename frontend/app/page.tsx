
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";
import Footer from "../components/Footer";

const features = [
  {
    title: "AI Resume Review",
    description:
      "Receive AI-powered feedback and personalised suggestions to improve your resume.",
    icon: "📄",
    href: "/dashboard",
  },
  {
    title: "Interview Preparation",
    description:
      "Practise role-based technical and HR interview questions to build your confidence.",
    icon: "🎯",
    href: "/dashboard",
  },
  {
    title: "Job Tracker",
    description:
      "Organise job applications, monitor application statuses and manage important deadlines.",
    icon: "💼",
    href: "/dashboard",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">

      <Navbar />

      <main className="flex-1">

        <Hero />

        <section
          id="features"
          className="bg-slate-50 px-6 py-20"
        >
          <div className="mx-auto max-w-7xl">

            <div className="mb-12 text-center">

              <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
                Core Features
              </h2>

              <p className="mt-4 text-slate-600">
                Everything you need to accelerate
                your career journey.
              </p>

            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">

              {features.map((feature) => (
                <FeatureCard
                  key={feature.title}
                  {...feature}
                />
              ))}

            </div>

          </div>
        </section>

      </main>

      <Footer />

    </div>
  );
}
