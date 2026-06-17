import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Palle Bhavana — Software Engineer at Amazon" },
      { name: "description", content: "Personal site of Palle Bhavana, Software Engineer at Amazon in Luxembourg and B.Tech Computer Science graduate from IIT Bombay." },
      { property: "og:title", content: "Palle Bhavana — Software Engineer at Amazon" },
      { property: "og:description", content: "Projects, experience, and writing from Palle Bhavana, Software Engineer at Amazon in Luxembourg." },
    ],
  }),
  component: Index,
});

const nav = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#teaching", label: "Teaching" },
  { href: "#contact", label: "Contact" },
];

const projects = [
  {
    title: "Music Mood Detection from Audio & Lyrics",
    meta: "Autumn 2023 · Prof. Preethi Jyothi · AI/ML",
    body: "Built a dataset from the Spotify API and LyricsGenius, enriched lyrics with 250-dim TF-IDF features, and trained neural nets and ensemble classifiers — XGBoost reached 82% test accuracy.",
    tags: ["Python", "XGBoost", "TF-IDF", "Spotify API"],
  },
  {
    title: "Data Prefetching for SPEC",
    meta: "Spring 2023 · Prof. Biswabandan Panda · Computer Architecture",
    body: "Implemented Multi-Lookahead Offset prefetching and an IP-stride prefetcher in the LLC of an IPCP-based hardware prefetcher, tuning priorities for a 3.55% IPC improvement.",
    tags: ["C++", "Architecture", "Cache"],
  },
  {
    title: "Learning Management System",
    meta: "Autumn 2022 · Prof. Kavi Arya · Software Systems",
    body: "Django + SQLite LMS with auth sessions, lab pages, assignment uploads, and automated assignment checking using bash and Python scripts.",
    tags: ["Django", "SQLite", "Python"],
  },
  {
    title: "Railway Journey Planner",
    meta: "Autumn 2022 · Prof. Supratik Chakraborty · DSA Lab",
    body: "QuickSort, hashing, and KMP for journey storage, prefix-search on stations, and a memory-constrained QuickSort on linked lists for sorted journey listings.",
    tags: ["C++", "Algorithms"],
  },
  {
    title: "Random Walker",
    meta: "Autumn 2022 · Prof. Suyash Awate · Data Analysis",
    body: "Simulated 1-D random walks in MATLAB, computed empirical mean/variance, and verified the Law of Large Numbers against a Gaussian limit over 10⁴ walkers.",
    tags: ["MATLAB", "Probability"],
  },
  {
    title: "SAT Solver for a Sliding Puzzle",
    meta: "Spring 2023 · Prof. Ashutosh Gupta · Logic for CS",
    body: "Encoded sliding-puzzle moves as Boolean constraints in Z3 and solved with the Z3 SAT engine to plan valid move sequences.",
    tags: ["Z3", "SAT", "Logic"],
  },
  {
    title: "Telecommunication over Sound",
    meta: "Spring 2023 · Prof. Bhaskaran Raman · Computer Networks Lab",
    body: "Encoded the physical layer with audio frequencies, framed bit-stuffed packets, and used 2-D parity for single-bit error correction over an acoustic channel.",
    tags: ["Networks", "Signal"],
  },
  {
    title: "Template Matching via NCC",
    meta: "Spring 2023 · Prof. B.K. Mohan · Satellite Image Processing",
    body: "Normalized Cross-Correlation template matching with a sliding window to detect target objects in larger satellite images.",
    tags: ["Image Processing"],
  },
];

const skills = [
  { group: "Programming", items: ["C", "C++", "Python", "Java", "Go", "SQL", "Prolog", "Bash", "Assembly"] },
  { group: "Data Science", items: ["Pandas", "NumPy", "PyTorch", "TensorFlow", "Keras", "SciPy", "Apache Beam"] },
  { group: "Software & Tools", items: ["Kubernetes", "Docker", "Android Studio", "PostgreSQL", "Django", "Linux", "LaTeX", "Git"] },
];

const teaching = [
  { role: "Teaching Assistant — Compilers", time: "Jan 2025 – May 2025", who: "CS 327M, IIT Bombay" },
  { role: "Teaching Assistant — Computer Networks", time: "Aug 2024 – Dec 2024", who: "IIT Bombay" },
  { role: "Convener — Cybersecurity Club (CSec)", time: "May 2022 – Apr 2023", who: "IIT Bombay" },
];

const experience = [
  {
    title: "Software Engineer",
    org: "Amazon",
    location: "Luxembourg",
    time: "Present",
    bullets: [
      "Re-architected a seller-selection scheduler's DynamoDB access pattern, replacing a per-type fetch loop with a single bounded query on a new status-partitioned global secondary index (across CDK, DAO, and Lambda layers), improving scheduling efficiency.",
      "Designed and delivered an end-to-end plugin test framework — containerized Lambda (Docker), CDK deployment stack, IAM permissions, and sync/async invocation tests — and fixed async callback deserialization bugs that improved plugin execution reliability.",
      "Onboarded and operated a tax-calculation data pipeline, building and versioning data tables through multiple schema migrations with production backfills, and recovering blocked pipeline jobs to restore data delivery.",
      "Provisioned secure cloud infrastructure as code (Kinesis streams, scoped IAM roles, CloudWatch security alarms) and implemented VAT-inclusive tax validation with supporting integration tests.",
      "Expanded automated test coverage across services with E2E integration and regression test suites, strengthening release quality and reducing operational alarm noise.",
    ],
  },
  {
    title: "Software Engineering Intern",
    org: "Google",
    location: "Google India",
    time: "Summer 2024",
    bullets: [
      "Worked on Work Experience Temporal Data in Feature Store (Googler Technology & Engineering Support).",
      "Added capability for writing and reading time-series data in the Feature Store, making reads/writes 3× faster.",
      "Designed and built an Apache Beam pipeline to efficiently handle large volumes of data in the Feature Store.",
      "Created benchmarks for the Feature Store to analyze read and write times across different data volumes.",
    ],
  },
  {
    title: "Software Engineering Intern",
    org: "Google Cloud",
    location: "Google India",
    time: "Summer 2023",
    bullets: [
      "Built a Helm chart repository for the GCP Provider for the Secrets Store Container Storage Interface Driver.",
      "Automated installation so the Secrets Store CSI driver is installed as a dependency and its audience value is set automatically for the provider to use the token.",
      "Removed security bugs in the GCP Provider as part of an extended project.",
    ],
  },
];

function Index() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 backdrop-blur-md bg-background/70 border-b border-border">
        <div className="mx-auto max-w-5xl px-6 h-16 flex items-center justify-between">
          <a href="#top" className="font-serif text-lg font-semibold tracking-tight">
            Palle Bhavana<span className="text-accent">.</span>
          </a>
          <nav className="hidden md:flex gap-6 text-sm text-muted-foreground">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-foreground transition-colors">
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-6">
        {/* HERO */}
        <section className="section-pad pt-20">
          <p className="chip mb-6">Software Engineer at Amazon · Luxembourg · IIT Bombay alum</p>
          <h1 className="text-5xl md:text-7xl font-serif font-semibold leading-[1.02]">
            Hi, I'm <span className="text-accent">Bhavana</span>.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            I'm a Software Engineer at Amazon in Luxembourg, with a B.Tech in Computer Science from IIT Bombay.
            I like building things that sit at the seam of <em className="text-foreground/90">systems</em>,
            <em className="text-foreground/90"> machine learning</em>, and the small engineering puzzles
            in between. Originally from Hyderabad, currently in Luxembourg.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#experience"
              className="inline-flex items-center rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:opacity-90 transition"
            >
              See experience
            </a>
            <a
              href="mailto:pbhavana5454@gmail.com"
              className="inline-flex items-center rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium hover:bg-secondary transition"
            >
              Get in touch
            </a>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section-pad border-t border-border">
          <div className="grid md:grid-cols-3 gap-10">
            <h2 className="text-3xl font-serif font-semibold">About</h2>
            <div className="md:col-span-2 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm a Software Engineer at <span className="text-foreground">Amazon</span> in{" "}
                <span className="text-foreground">Luxembourg</span>, with a B.Tech in Computer Science from{" "}
                <span className="text-foreground">IIT Bombay</span>. My work sits at the intersection of
                systems, machine learning, and reliable software — and I enjoy the engineering puzzles that
                come up in between.
              </p>
              <p>
                Previously I interned at Google (2023 and 2024), working on Feature Store temporal data and
                Cloud security tooling. At IIT Bombay, I spent a year leading the Cybersecurity Club and TA'd
                for courses on Compilers and Computer Networks. When I'm not at a terminal, you'll find me on
                long walks — Marine Drive in Mumbai still holds a special place.
              </p>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section-pad border-t border-border">
          <div className="grid md:grid-cols-3 gap-10">
            <h2 className="text-3xl font-serif font-semibold">Experience</h2>
            <div className="md:col-span-2 space-y-6">
              {experience.map((e) => (
                <div key={`${e.org}-${e.time}`} className="rounded-2xl border border-border bg-card p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-serif font-semibold">
                      {e.title} <span className="text-muted-foreground font-normal">· {e.org}</span>
                    </h3>
                    <span className="text-sm text-muted-foreground">{e.time}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{e.location}</p>
                  <ul className="mt-4 space-y-2 text-sm list-disc pl-4 marker:text-accent">
                    {e.bullets.map((b, i) => (
                      <li key={i} className="leading-relaxed pl-1">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="section-pad border-t border-border">
          <div className="grid md:grid-cols-3 gap-10">
            <h2 className="text-3xl font-serif font-semibold">Education</h2>
            <div className="md:col-span-2 space-y-6">
              <div className="rounded-2xl border border-border bg-card p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-serif font-semibold">Indian Institute of Technology, Bombay</h3>
                  <span className="text-sm text-muted-foreground">2022 – 2026</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">B.Tech, Computer Science & Engineering · Powai, Mumbai</p>
                <p className="mt-4 text-sm">
                  Coursework spanning Compilers, Computer Architecture, Networks, AI/ML, Logic,
                  Data Structures, Software Systems, and Satellite Image Processing.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section-pad border-t border-border">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <h2 className="text-3xl font-serif font-semibold">Selected projects</h2>
            <p className="text-sm text-muted-foreground max-w-sm">
              A handful of coursework and self-driven projects I keep coming back to.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {projects.map((p) => (
              <article
                key={p.title}
                className="group rounded-2xl border border-border bg-card p-6 hover:border-accent/60 transition-colors"
              >
                <h3 className="font-serif text-lg font-semibold leading-snug">{p.title}</h3>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{p.meta}</p>
                <p className="mt-4 text-sm text-foreground/80 leading-relaxed">{p.body}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section-pad border-t border-border">
          <div className="grid md:grid-cols-3 gap-10">
            <h2 className="text-3xl font-serif font-semibold">Toolbox</h2>
            <div className="md:col-span-2 space-y-6">
              {skills.map((s) => (
                <div key={s.group}>
                  <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-3">{s.group}</h3>
                  <div className="flex flex-wrap gap-2">
                    {s.items.map((i) => (
                      <span key={i} className="chip">{i}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TEACHING */}
        <section id="teaching" className="section-pad border-t border-border">
          <div className="grid md:grid-cols-3 gap-10">
            <h2 className="text-3xl font-serif font-semibold">Teaching & service</h2>
            <div className="md:col-span-2 space-y-3">
              {teaching.map((t) => (
                <div key={t.role} className="flex items-baseline justify-between gap-4 border-b border-border/70 py-4">
                  <div>
                    <p className="font-medium">{t.role}</p>
                    <p className="text-sm text-muted-foreground">{t.who}</p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">{t.time}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section-pad border-t border-border">
          <div className="rounded-3xl bg-primary text-primary-foreground p-10 md:p-14">
            <h2 className="text-3xl md:text-4xl font-serif font-semibold max-w-xl leading-tight">
              Want to chat about engineering, a project, or just say hi?
            </h2>
            <p className="mt-4 text-primary-foreground/75 max-w-lg">
              I'm always up for interesting conversations — systems, ML, side projects, or
              random CS rabbit holes.
            </p>
            <div className="mt-8 grid sm:grid-cols-3 gap-4 text-sm">
              <a href="mailto:pbhavana5454@gmail.com" className="rounded-xl bg-primary-foreground/10 hover:bg-primary-foreground/15 transition px-5 py-4">
                <p className="text-primary-foreground/60 text-xs uppercase tracking-widest">Email</p>
                <p className="mt-1 font-medium">pbhavana5454@gmail.com</p>
              </a>
              <a href="tel:+919849269459" className="rounded-xl bg-primary-foreground/10 hover:bg-primary-foreground/15 transition px-5 py-4">
                <p className="text-primary-foreground/60 text-xs uppercase tracking-widest">Phone</p>
                <p className="mt-1 font-medium">+91 98492 69459</p>
              </a>
              <a href="https://www.linkedin.com/in/bhavana-reddy-palle-36932b241/" target="_blank" rel="noreferrer" className="rounded-xl bg-primary-foreground/10 hover:bg-primary-foreground/15 transition px-5 py-4">
                <p className="text-primary-foreground/60 text-xs uppercase tracking-widest">LinkedIn</p>
                <p className="mt-1 font-medium">Bhavana Reddy Palle</p>
              </a>
            </div>
          </div>
        </section>

        <footer className="py-10 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Palle Bhavana · Built with care in Luxembourg.
        </footer>
      </main>
    </div>
  );
}
