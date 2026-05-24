import { createFileRoute } from "@tanstack/react-router";
import muneera from "@/assets/muneera-cutout.png";
import galaxy from "@/assets/galaxy.jpg";
import {
  Github,
  Linkedin,
  Code2,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Cpu,
  Wrench,
  BrainCircuit,
  GraduationCap,
  Briefcase,
  Sparkles,
  Download,
  Send,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Muneera Parveen H — AI & Data Science Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Muneera Parveen H, AI & Data Science student and aspiring Machine Learning Engineer.",
      },
      { property: "og:title", content: "Muneera Parveen H — AI & DS Portfolio" },
      {
        property: "og:description",
        content: "AI & Data Science student & aspiring ML Engineer.",
      },
    ],
  }),
  component: Portfolio,
});

const skills = [
  { icon: Cpu, title: "Programming", items: ["Java", "Python", "C"] },
  {
    icon: Wrench,
    title: "Frameworks & Tools",
    items: ["Git", "GitHub", "IntelliJ", "VS Code", "Figma"],
  },
  {
    icon: BrainCircuit,
    title: "Core Concepts",
    items: ["OOP", "DSA", "CRUD", "Machine Learning"],
  },
];

const projects = [
  {
    title: "Stress Classifier using CNN",
    tag: "Internship Project",
    desc: "Image-based stress classification built with Python & TensorFlow during ML internship training.",
    stack: ["Python", "TensorFlow", "CNN"],
  },
  {
    title: "Invoice OCR Extraction — APOIES",
    tag: "Hackathon",
    desc: "AI-powered OCR system that auto-extracts and organizes invoice data with improved accuracy.",
    stack: ["Python", "OCR", "AI"],
  },
  {
    title: "Crop Recommendation",
    tag: "Hackathon",
    desc: "Predicts ideal crops using real-time soil properties from satellite data and IoT sensors.",
    stack: ["ML", "IoT", "Team"],
  },
];

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="mb-12">
        <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-sky-400">
          <span className="h-px w-8 bg-sky-400/60" />
          {eyebrow}
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl md:text-5xl">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

function Portfolio() {
  return (
    <div className="relative min-h-screen overflow-hidden text-slate-200">
      {/* Galaxy background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <img
          src={galaxy}
          alt=""
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05060f]/40 via-[#05060f]/70 to-[#05060f]" />
        {Array.from({ length: 40 }).map((_, i) => (
          <span
            key={i}
            className="absolute h-[2px] w-[2px] rounded-full bg-white animate-twinkle"
            style={{
              top: `${(i * 53) % 100}%`,
              left: `${(i * 37) % 100}%`,
              animationDelay: `${(i % 5) * 0.6}s`,
              opacity: 0.6,
            }}
          />
        ))}
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#05060f]/60 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#home" className="flex items-center gap-2 font-bold tracking-tight">
            <Sparkles className="h-5 w-5 text-sky-400" />
            <span className="text-gradient">Muneera.P</span>
          </a>
          <ul className="hidden gap-8 text-sm text-slate-400 md:flex">
            {["About", "Skills", "Work", "Education", "Contact"].map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase()}`}
                  className="transition hover:text-sky-300"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="mailto:muneeraparveen2k5@gmail.com"
            className="hidden items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-sm text-sky-200 transition hover:bg-sky-400/20 sm:inline-flex"
          >
            Contact <ArrowUpRight className="h-4 w-4" />
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 pt-20 pb-32 md:grid-cols-2 md:pt-32"
      >
        <div className="animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-slate-900/50 px-4 py-1.5 text-xs text-sky-300 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
            </span>
            Available for Internships & Collabs
          </div>

          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-50 sm:text-6xl md:text-7xl">
            Muneera <br />
            <span className="text-gradient">Parveen H</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-400">
            AI & Data Science Student &{" "}
            <span className="text-sky-300">Aspiring Machine Learning Engineer</span>{" "}
            — turning data into intelligent systems.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:shadow-sky-500/60"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
            </a>
            <a
              href="/resume.pdf"
              download
              className="group inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-400/10 px-6 py-3 text-sm font-semibold text-sky-200 backdrop-blur transition hover:bg-sky-400/20"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur transition hover:bg-white/10"
            >
              <Send className="h-4 w-4" />
              Send Message
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-6 text-sm text-slate-500">
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-sky-400" /> The Nilgiris, TN
            </span>
            <span className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-sky-400" /> +91 80152 07517
            </span>
          </div>
        </div>

        {/* Photo */}
        <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">
          <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-sky-400/20" />
          <div className="absolute inset-6 animate-spin-slow rounded-full border border-dashed border-indigo-400/20 [animation-direction:reverse]" />

          <div className="absolute inset-10 rounded-full bg-gradient-to-tr from-sky-500/30 via-indigo-500/20 to-purple-500/30 blur-3xl" />

          <div className="relative h-[78%] w-[78%] animate-float overflow-hidden rounded-full glow-ring bg-black">
            <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-black" />
            <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/10 via-transparent to-indigo-500/10" />
            <img
              src={muneera}
              alt="Muneera Parveen H"
              className="animate-zoom-in-soft absolute inset-x-0 bottom-0 mx-auto h-[105%] w-auto object-contain"
            />
          </div>

          <div className="glass absolute -left-2 top-10 rounded-2xl px-4 py-2 text-xs text-sky-200 shadow-xl">
            <BrainCircuit className="mr-1 inline h-4 w-4" /> ML / CNN
          </div>
          <div className="glass absolute -right-2 bottom-16 rounded-2xl px-4 py-2 text-xs text-indigo-200 shadow-xl">
            <Code2 className="mr-1 inline h-4 w-4" /> Python · Java
          </div>
        </div>
      </section>

      {/* About */}
      <Section
        id="about"
        eyebrow="About"
        title={
          <>
            Curious about <span className="text-gradient">intelligent systems</span>.
          </>
        }
      >
        <div className="grid gap-8 md:grid-cols-3">
          <p className="md:col-span-2 text-lg leading-relaxed text-slate-300">
            I'm an Artificial Intelligence and Data Science undergrad with a
            grounding in <span className="text-sky-300">Java, C and Python</span>.
            I love participating in hackathons, exploring how AI translates into
            practical impact, and building things that connect data, models and
            people. Currently sharpening my skills in machine learning, deep
            learning and software engineering fundamentals.
          </p>
          <div className="glass rounded-2xl p-6">
            <p className="text-xs uppercase tracking-widest text-sky-400">Focus</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>· Machine Learning & CNNs</li>
              <li>· Data Structures & Algorithms</li>
              <li>· Hackathon problem-solving</li>
              <li>· Clean, testable code</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Skills */}
      <Section
        id="skills"
        eyebrow="Skills"
        title={<>Tools of the <span className="text-gradient">trade</span></>}
      >
        <div className="grid gap-6 md:grid-cols-3">
          {skills.map((s) => (
            <div
              key={s.title}
              className="glass group rounded-2xl p-6 transition hover:-translate-y-1 hover:border-sky-400/40"
            >
              <s.icon className="h-8 w-8 text-sky-400 transition group-hover:text-sky-300" />
              <h3 className="mt-5 text-lg font-semibold text-slate-100">
                {s.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <span
                    key={i}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Experience + Projects */}
      <Section
        id="work"
        eyebrow="Experience & Projects"
        title={<>Building, shipping & <span className="text-gradient">learning</span></>}
      >
        <div className="mb-12 glass rounded-2xl p-6 md:p-8">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-sky-500/10 p-3">
              <Briefcase className="h-6 w-6 text-sky-300" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-100">
                Internship — Networkz System
              </h3>
              <p className="mt-1 text-sm text-sky-400">AI / ML Trainee</p>
              <p className="mt-3 text-slate-400">
                Hands-on exposure to AI/ML technologies and modeling software
                during practical training — strengthening problem-solving and
                analytical skills. Also completed a 15-day Java Bootcamp at DAIT
                covering OOP and DSA.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className="glass group relative overflow-hidden rounded-2xl p-6 transition hover:-translate-y-1 hover:border-indigo-400/40"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-sky-500/20 to-indigo-500/20 blur-2xl transition group-hover:scale-150" />
              <span className="relative text-xs uppercase tracking-widest text-indigo-300">
                0{i + 1} · {p.tag}
              </span>
              <h3 className="relative mt-3 text-lg font-semibold text-slate-50">
                {p.title}
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-slate-400">
                {p.desc}
              </p>
              <div className="relative mt-5 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md bg-slate-800/60 px-2 py-1 text-[11px] text-sky-200"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Education */}
      <Section
        id="education"
        eyebrow="Education"
        title={<>Academic <span className="text-gradient">journey</span></>}
      >
        <div className="space-y-4">
          {[
            {
              school: "Dhaanish Ahmed Institute of Technology",
              degree: "B.Tech — Artificial Intelligence and Data Science",
              date: "2023 — 2027",
              score: "CGPA 8.3",
            },
            {
              school: "GHSS Pandalur",
              degree: "Higher Secondary Education",
              date: "2021 — 2023",
              score: "75%",
            },
            {
              school: "St. Francis Xaviers Girl's High School",
              degree: "High School Education",
              date: "2020 — 2021",
              score: "100%",
            },
          ].map((e) => (
            <div
              key={e.school}
              className="glass flex flex-col gap-3 rounded-2xl p-6 transition hover:border-sky-400/40 md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-indigo-500/10 p-3">
                  <GraduationCap className="h-5 w-5 text-indigo-300" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-100">{e.school}</h3>
                  <p className="text-sm text-slate-400">{e.degree}</p>
                </div>
              </div>
              <div className="flex gap-6 text-sm md:text-right">
                <span className="text-slate-500">{e.date}</span>
                <span className="font-semibold text-sky-300">{e.score}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Contact / Send Message */}
      <Section
        id="contact"
        eyebrow="Contact"
        title={<>Send me a <span className="text-gradient">message</span></>}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            const name = encodeURIComponent(String(fd.get("name") || ""));
            const msg = encodeURIComponent(String(fd.get("message") || ""));
            window.location.href = `mailto:muneeraparveen2k5@gmail.com?subject=Hello from ${name}&body=${msg}`;
          }}
          className="glass mx-auto grid max-w-2xl gap-4 rounded-2xl p-6 md:p-8"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <input
              name="name"
              required
              placeholder="Your name"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400/50 focus:outline-none"
            />
            <input
              name="email"
              type="email"
              required
              placeholder="Your email"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400/50 focus:outline-none"
            />
          </div>
          <textarea
            name="message"
            required
            rows={5}
            placeholder="Your message..."
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400/50 focus:outline-none"
          />
          <button
            type="submit"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:shadow-sky-500/60"
          >
            <Send className="h-4 w-4" />
            Send Message
          </button>
        </form>
      </Section>


      {/* Footer */}
      <footer className="relative border-t border-white/5 mt-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-50 md:text-5xl">
            Let's <span className="text-gradient">build something</span> together.
          </h2>
          <a
            href="mailto:muneeraparveen2k5@gmail.com"
            className="inline-flex items-center gap-2 text-lg text-sky-300 hover:text-sky-200"
          >
            <Mail className="h-5 w-5" />
            muneeraparveen2k5@gmail.com
          </a>
          <div className="flex gap-4">
            {[
              { icon: Linkedin, label: "LinkedIn", href: "#" },
              { icon: Github, label: "GitHub", href: "#" },
              { icon: Code2, label: "LeetCode", href: "#" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="glass rounded-full p-3 transition hover:-translate-y-1 hover:border-sky-400/50 hover:text-sky-300"
              >
                <s.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} Muneera Parveen H. Crafted among the stars.
          </p>
        </div>
      </footer>
    </div>
  );
}
