
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const stats = [
  { title: "Applications", value: "12", icon: "💼" },
  { title: "Interviews", value: "4", icon: "🎯" },
  { title: "Resume Score", value: "85%", icon: "📄" },
  { title: "Offers", value: "2", icon: "🏆" },
];

const applications = [
  {
    company: "Google",
    role: "Software Intern",
    status: "Applied",
  },
  {
    company: "Infosys",
    role: "Developer",
    status: "Interview",
  },
  {
    company: "TCS",
    role: "Graduate Trainee",
    status: "Pending",
  },
];

export default function Dashboard() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 bg-slate-50 px-5 py-12">
        <div className="mx-auto max-w-7xl">

          <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Career Dashboard
          </h1>

          <p className="mt-3 text-slate-600">
            Welcome to CareerPilot AI. Track your career
            progress and manage your applications.
          </p>

          <p className="mt-3 text-sm text-blue-600">
            Demo dashboard — sample data
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {stats.map((stat) => (
              <div
                key={stat.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="text-3xl">{stat.icon}</div>

                <p className="mt-4 text-slate-500">
                  {stat.title}
                </p>

                <h2 className="mt-2 text-3xl font-bold text-blue-600">
                  {stat.value}
                </h2>
              </div>
            ))}

          </div>

          <section className="mt-10 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="mb-6 text-xl font-bold">
              Recent Applications
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">

                <thead className="bg-slate-100">
                  <tr>
                    <th className="p-4">Company</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {applications.map((application) => (
                    <tr
                      key={application.company}
                      className="border-b border-slate-200"
                    >
                      <td className="p-4 font-semibold">
                        {application.company}
                      </td>

                      <td className="p-4">
                        {application.role}
                      </td>

                      <td className="p-4">
                        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                          {application.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

          </section>

          <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="text-xl font-bold">
              Career Progress
            </h2>

            <div className="mt-5 flex justify-between text-sm">
              <span>Overall Progress</span>
              <span>70%</span>
            </div>

            <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full w-[70%] rounded-full bg-blue-600" />
            </div>

            <p className="mt-4 text-sm text-slate-500">
              Keep improving your resume and preparing
              for upcoming interviews.
            </p>

          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
