import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import muneera from "@/assets/muneera-cutout.png";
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
  Download,
  Send,
  Zap,
  Award,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MUNEERA.DEV — Cyberpunk AI Portfolio" },
      {
        name: "description",
        content:
          "Muneera Parveen — B.Tech AI & Data Science student building intelligent systems with code, curiosity, and a touch of neon.",
      },
    ],
  }),
  component: Portfolio,
});

const NAV = ["About", "Skills", "Projects", "Experience", "Education", "Certs", "Contact"];

const skills = [
  { icon: Cpu, title: "Languages", items: ["Java", "Python", "C"] },
  { icon: Wrench, title: "Tools", items: ["Git", "GitHub", "IntelliJ", "VS Code", "Figma"] },
  { icon: BrainCircuit, title: "Core", items: ["OOP", "DSA", "ML", "CNN", "OCR"] },
];

const projects = [
  {
    title: "Stress Classifier // CNN",
    tag: "INTERNSHIP",
    desc: "Image-based stress classification built with Python & TensorFlow during ML internship training.",
    stack: ["Python", "TensorFlow", "CNN"],
  },
  {
    title: "Invoice OCR // APOIES",
    tag: "HACKATHON",
    desc: "AI-powered OCR system that auto-extracts and organizes invoice data with improved accuracy.",
    stack: ["Python", "OCR", "AI"],
  },
  {
    title: "Crop Recommendation",
    tag: "HACKATHON",
    desc: "Predicts ideal crops using real-time soil properties from satellite data and IoT sensors.",
    stack: ["ML", "IoT", "Team"],
  },
];

const stats = [
  { value: "8.3", label: "CGPA" },
  { value: "3", label: "PROJECTS" },
  { value: "5", label: "CERTS" },
  { value: "3", label: "LANGUAGES" },
];

const certs = [
  "Python Programming",
  "Machine Learning Essentials",
  "Java Bootcamp — DAIT",
  "AI/ML Internship — Networkz",
  "Data Science Fundamentals",
];

function useTypewriter(text: string, speed = 110) {
  const [out, setOut] = useState("");
  useEffect(() => {
    let i = 0;
    setOut("");
    const id = setInterval(() => {
      i++;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return out;
}

function SectionTitle({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return (
    <div className="mb-12 text-center">
      <div className="mb-3 inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.4em] text-neon-cyan">
        <span className="h-px w-8 bg-[#00f0ff]/60" />
        {eyebrow}
        <span className="h-px w-8 bg-[#00f0ff]/60" />
      </div>
      <h2 className="font-display text-3xl font-black tracking-tight text-slate-50 sm:text-4xl md:text-5xl">
        {children}
      </h2>
    </div>
  );
}

function Portfolio() {
  const typed = useTypewriter("PARVEEN");

  return (
    <div className="relative min-h-screen overflow-hidden text-slate-200">
      {/* Background layers */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[#04030d]">
        {/* radial neon lights */}
        <div className="absolute -left-32 -top-32 h-[60vh] w-[60vh] rounded-full bg-[#00f0ff]/20 blur-[120px]" />
        <div className="absolute -right-32 top-20 h-[55vh] w-[55vh] rounded-full bg-[#ff2bd6]/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-[50vh] w-[50vh] rounded-full bg-[#b026ff]/20 blur-[140px]" />
        {/* cyber grid */}
        <div className="absolute inset-0 cyber-grid opacity-60" />
        {/* twinkling stars */}
        {Array.from({ length: 60 }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              top: `${(i * 53) % 100}%`,
              left: `${(i * 37) % 100}%`,
              width: `${(i % 3) + 1}px`,
              height: `${(i % 3) + 1}px`,
              animationDelay: `${(i % 6) * 0.5}s`,
            }}
          />
        ))}
        {/* rising particles */}
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={`p-${i}`}
            className="absolute bottom-0 h-1 w-1 rounded-full animate-particle"
            style={{
              left: `${(i * 57) % 100}%`,
              background: i % 2 ? "#00f0ff" : "#ff2bd6",
              boxShadow: `0 0 8px ${i % 2 ? "#00f0ff" : "#ff2bd6"}`,
              animationDelay: `${i * 1.1}s`,
              animationDuration: `${14 + (i % 6)}s`,
            }}
          />
        ))}
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#00f0ff]/15 bg-[#04030d]/70 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="font-display text-xl font-black tracking-wider">
            <span className="text-neon-cyan">MUNEERA</span>
            <span className="text-neon-pink">.DEV</span>
          </a>
          <ul className="hidden items-center gap-2 lg:flex">
            {NAV.map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase()}`}
                  className="btn-neon-outline rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="lg:hidden btn-neon-outline rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest"
          >
            Menu
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="relative mx-auto max-w-7xl px-6 pt-20 pb-24 text-center">
        <div className="animate-fade-up mx-auto inline-flex items-center gap-2 rounded-full border border-[#00f0ff]/30 bg-[#00f0ff]/5 px-4 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.3em] text-neon-cyan">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00f0ff] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00f0ff]" />
          </span>
          SYSTEM ONLINE · AVAILABLE FOR HIRE
        </div>

        <h1 className="animate-fade-up mt-8 font-display text-6xl font-black leading-[1.05] tracking-tight sm:text-7xl md:text-8xl">
          <span className="text-slate-100" style={{ textShadow: "0 0 18px rgba(255,255,255,0.25)" }}>
            MUNEERA
          </span>
          <br />
          <span className="text-neon-cyan">
            {typed}
            <span className="caret-blink ml-2 inline-block h-[0.9em] w-[6px] translate-y-1 bg-[#00f0ff]" />
          </span>
        </h1>

        <p className="animate-fade-up mx-auto mt-8 max-w-2xl font-mono-tech text-base text-slate-300/90 sm:text-lg">
          B.Tech AI & Data Science Student · Building intelligent systems with{" "}
          <span className="text-neon-cyan">code</span>,{" "}
          <span className="text-neon-pink">curiosity</span>, and a touch of{" "}
          <span className="text-neon-purple">neon</span>.
        </p>

        {/* Avatar */}
        <div className="relative mx-auto mt-14 flex aspect-square w-64 items-center justify-center sm:w-80">
          <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-[#00f0ff]/40" />
          <div className="absolute inset-4 animate-spin-slow rounded-full border border-dashed border-[#ff2bd6]/40 [animation-direction:reverse]" />
          <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#00f0ff]/40 via-[#b026ff]/30 to-[#ff2bd6]/40 blur-2xl" />
          <div className="relative h-[78%] w-[78%] animate-float animate-pulse-glow overflow-hidden rounded-full bg-black neon-border-cyan">
            <img
              src={muneera}
              alt="Muneera Parveen"
              className="animate-zoom-in-soft absolute inset-x-0 bottom-0 mx-auto h-[108%] w-auto object-contain"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="stat-ring mx-auto flex aspect-square w-32 flex-col items-center justify-center rounded-full"
            >
              <span className="font-display text-3xl font-black text-neon-cyan">{s.value}</span>
              <span className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.25em] text-slate-300">
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mx-auto mt-14 max-w-2xl">
          <a
            href="#contact"
            className="btn-neon-gradient group flex items-center justify-center gap-3 rounded-full px-8 py-5 font-display text-lg font-black uppercase tracking-[0.25em]"
          >
            <Zap className="h-5 w-5" />
            HIRE ME NOW
            <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a
              href="/resume.pdf"
              download
              className="btn-neon-outline inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-widest"
            >
              <Download className="h-4 w-4" /> Download Resume
            </a>
            <a
              href="#contact"
              className="btn-neon-outline inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-widest"
              style={{ borderColor: "rgba(255,43,214,0.5)", color: "#ffcdee" }}
            >
              <Send className="h-4 w-4" /> Send Message
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative mx-auto max-w-6xl px-6 py-24 animate-fade-up">
        <SectionTitle eyebrow="// About Me">
          Curious about <span className="text-cyber-gradient">intelligent systems</span>
        </SectionTitle>
        <div className="grid gap-6 md:grid-cols-3">
          <p className="glass-neon md:col-span-2 rounded-2xl p-8 text-lg leading-relaxed text-slate-300">
            I'm an{" "}
            <span className="text-neon-cyan">Artificial Intelligence and Data Science</span>{" "}
            undergrad fluent in Java, C and Python. I thrive in hackathons, exploring how AI
            translates into real-world impact, and shipping things that connect data, models and
            people. Currently leveling up in machine learning, deep learning and software
            engineering fundamentals.
          </p>
          <div className="glass-neon rounded-2xl p-6">
            <p className="font-mono-tech text-xs uppercase tracking-widest text-neon-pink">
              // Focus
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>› Machine Learning & CNNs</li>
              <li>› Data Structures & Algorithms</li>
              <li>› Hackathon problem-solving</li>
              <li>› Clean, testable code</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="relative mx-auto max-w-6xl px-6 py-24">
        <SectionTitle eyebrow="// Skills">
          Tools of the <span className="text-cyber-gradient">trade</span>
        </SectionTitle>
        <div className="grid gap-6 md:grid-cols-3">
          {skills.map((s) => (
            <div
              key={s.title}
              className="glass-neon group rounded-2xl p-6 transition hover:-translate-y-1"
            >
              <s.icon className="h-8 w-8 text-neon-cyan transition group-hover:scale-110" />
              <h3 className="mt-5 font-display text-lg font-bold uppercase tracking-wider text-slate-100">
                {s.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <span
                    key={i}
                    className="rounded-full border border-[#00f0ff]/30 bg-[#00f0ff]/5 px-3 py-1 font-mono-tech text-xs text-neon-cyan"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="relative mx-auto max-w-6xl px-6 py-24">
        <SectionTitle eyebrow="// Projects">
          Building, shipping & <span className="text-cyber-gradient">learning</span>
        </SectionTitle>
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className="glass-neon group relative overflow-hidden rounded-2xl p-6 transition hover:-translate-y-1"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-[#00f0ff]/30 to-[#ff2bd6]/30 blur-2xl transition group-hover:scale-150" />
              <span className="relative font-mono-tech text-xs uppercase tracking-widest text-neon-pink">
                0{i + 1} · {p.tag}
              </span>
              <h3 className="relative mt-3 font-display text-lg font-bold text-slate-50">
                {p.title}
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-slate-400">{p.desc}</p>
              <div className="relative mt-5 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-[#ff2bd6]/30 bg-[#ff2bd6]/5 px-2 py-1 font-mono-tech text-[11px] text-[#ffb8ec]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="relative mx-auto max-w-6xl px-6 py-24">
        <SectionTitle eyebrow="// Experience">
          Where I've <span className="text-cyber-gradient">trained</span>
        </SectionTitle>
        <div className="glass-neon rounded-2xl p-6 md:p-8">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-[#00f0ff]/10 p-3 neon-border-cyan">
              <Briefcase className="h-6 w-6 text-neon-cyan" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-slate-100">
                AI / ML Trainee — Networkz System
              </h3>
              <p className="mt-1 font-mono-tech text-xs uppercase tracking-widest text-neon-pink">
                Internship · Practical Training
              </p>
              <p className="mt-3 text-slate-400">
                Hands-on exposure to AI/ML technologies and modeling software — strengthening
                problem-solving and analytical skills. Also completed a 15-day Java Bootcamp at
                DAIT covering OOP and DSA.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="relative mx-auto max-w-6xl px-6 py-24">
        <SectionTitle eyebrow="// Education">
          Academic <span className="text-cyber-gradient">journey</span>
        </SectionTitle>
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
              className="glass-neon flex flex-col gap-3 rounded-2xl p-6 md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-[#ff2bd6]/10 p-3 neon-border-pink">
                  <GraduationCap className="h-5 w-5 text-neon-pink" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-slate-100">{e.school}</h3>
                  <p className="text-sm text-slate-400">{e.degree}</p>
                </div>
              </div>
              <div className="flex gap-6 text-sm md:text-right">
                <span className="font-mono-tech text-slate-500">{e.date}</span>
                <span className="font-display font-bold text-neon-cyan">{e.score}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CERTS */}
      <section id="certs" className="relative mx-auto max-w-6xl px-6 py-24">
        <SectionTitle eyebrow="// Certifications">
          Badges <span className="text-cyber-gradient">earned</span>
        </SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certs.map((c) => (
            <div
              key={c}
              className="glass-neon flex items-center gap-3 rounded-xl p-4 transition hover:-translate-y-1"
            >
              <Award className="h-5 w-5 shrink-0 text-neon-pink" />
              <span className="font-mono-tech text-sm text-slate-200">{c}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative mx-auto max-w-3xl px-6 py-24">
        <SectionTitle eyebrow="// Contact">
          Send a <span className="text-cyber-gradient">transmission</span>
        </SectionTitle>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            const name = encodeURIComponent(String(fd.get("name") || ""));
            const msg = encodeURIComponent(String(fd.get("message") || ""));
            window.location.href = `mailto:muneeraparveen2k5@gmail.com?subject=Hello from ${name}&body=${msg}`;
          }}
          className="glass-neon grid gap-4 rounded-2xl p-6 md:p-8"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <input
              name="name"
              required
              placeholder="> your name"
              className="rounded-xl border border-[#00f0ff]/25 bg-black/40 px-4 py-3 font-mono-tech text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#00f0ff] focus:outline-none focus:shadow-[0_0_15px_rgba(0,240,255,0.4)]"
            />
            <input
              name="email"
              type="email"
              required
              placeholder="> your email"
              className="rounded-xl border border-[#00f0ff]/25 bg-black/40 px-4 py-3 font-mono-tech text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#00f0ff] focus:outline-none focus:shadow-[0_0_15px_rgba(0,240,255,0.4)]"
            />
          </div>
          <textarea
            name="message"
            required
            rows={5}
            placeholder="> your message..."
            className="rounded-xl border border-[#00f0ff]/25 bg-black/40 px-4 py-3 font-mono-tech text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#00f0ff] focus:outline-none focus:shadow-[0_0_15px_rgba(0,240,255,0.4)]"
          />
          <button
            type="submit"
            className="btn-neon-gradient inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-sm font-black uppercase tracking-[0.25em]"
          >
            <Send className="h-4 w-4" />
            Transmit Message
          </button>
        </form>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 font-mono-tech text-sm text-slate-400">
          <span className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-neon-cyan" /> muneeraparveen2k5@gmail.com
          </span>
          <span className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-neon-cyan" /> +91 80152 07517
          </span>
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-neon-cyan" /> The Nilgiris, TN
          </span>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative border-t border-[#00f0ff]/15 mt-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-14 text-center">
          <div className="font-display text-2xl font-black tracking-wider">
            <span className="text-neon-cyan">MUNEERA</span>
            <span className="text-neon-pink">.DEV</span>
          </div>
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
                className="glass-neon rounded-full p-3 text-neon-cyan transition hover:-translate-y-1"
              >
                <s.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
          <p className="font-mono-tech text-xs uppercase tracking-widest text-slate-600">
            © {new Date().getFullYear()} MUNEERA.DEV · <Sparkles className="inline h-3 w-3" /> Crafted in the neon grid
          </p>
        </div>
      </footer>
    </div>
  );
}
