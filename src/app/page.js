
const features = [
  {
    number: "01",
    title: "Academic Management",
    description:
      "Manage academic programs, departments and educational activities.",
  },
  {
    number: "02",
    title: "Student Management",
    description:
      "Organize student information, admissions and academic records.",
  },
  {
    number: "03",
    title: "Examination & Results",
    description:
      "Manage examinations, publish results and maintain academic records.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Navbar */}
      <header className="border-b border-slate-200">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <h1 className="text-xl font-bold tracking-tight">
            College<span className="text-blue-600">Hub</span>
          </h1>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#home" className="hover:text-blue-600">Home</a>
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#features" className="hover:text-blue-600">Features</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </div>

          <a
            href="/login"
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Login
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="bg-gradient-to-br from-slate-50 to-blue-50"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-blue-600">
              Smart College Management Platform
            </p>

            <h2 className="max-w-xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Manage Your College With One Platform.
            </h2>

            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
              A centralized platform to manage college activities,
              students, academics and institutional information.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#features"
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                Explore Platform
              </a>

              <a
                href="#about"
                className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold transition hover:bg-slate-50"
              >
                Learn More
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-white p-8 shadow-xl shadow-blue-100/50">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Platform Overview</p>
                <h3 className="mt-1 text-2xl font-bold">College Dashboard</h3>
              </div>
              <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                Centralized
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                ["Institutions", "Multiple"],
                ["Departments", "Organized"],
                ["Students", "Managed"],
                ["Academics", "Connected"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">{label}</p>
                  <p className="mt-2 text-lg font-bold">{value}</p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm leading-6 text-slate-500">
              One platform, multiple colleges, organized management.
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            About Platform
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            A Better Way to Manage Educational Institutions
          </h2>
          <p className="mt-5 leading-8 text-slate-600">
            CollegeHub is designed to bring institutional activities
            into one organized digital system. Each college will have
            its own website and management environment.
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              Core Features
            </p>
            <h2 className="mt-4 text-3xl font-bold">
              Everything in One Place
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="rounded-2xl border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-sm font-bold text-blue-600">
                  {feature.number}
                </span>
                <h3 className="mt-5 text-xl font-bold">
                  {feature.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-slate-200">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-8 md:flex-row">
          <p className="font-bold">
            College<span className="text-blue-600">Hub</span>
          </p>
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} CollegeHub. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
