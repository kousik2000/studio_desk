import { useState, useRef, useEffect } from "react";
import studioLogo from "@/imports/Untitled-1.png";

// ─── Email config ────────────────────────────────────────────────────────────
// To activate form submissions:
// 1. Go to https://web3forms.com
// 2. Enter studiodesk21@gmail.com → click "Create Access Key"
// 3. Copy the key from your inbox and paste it below
const WEB3FORMS_ACCESS_KEY = "9da18754-e1a4-4326-ba5e-a355d8ee7bdf";
// ─────────────────────────────────────────────────────────────────────────────

const TERRA = "#E8754F";

const HERO_IMG = "https://images.unsplash.com/photo-1603901622056-0a5bee231395?w=900&h=700&fit=crop&auto=format";
const SERVICE_IMGS = [
  "https://images.unsplash.com/photo-1599420186985-5c3d1a038e84?w=200&h=200&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=200&h=200&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1628744876497-eb30460be9f6?w=200&h=200&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1678388583153-f0e667c97288?w=200&h=200&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1453586857165-eb78d44460ca?w=200&h=200&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1646987916641-1f3c8992daa2?w=200&h=200&fit=crop&auto=format",
];

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Plans", href: "#plans" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const audienceCards = [
  { n: "01", title: "ARCHITECTURE FIRMS", body: "Overflow support for working drawings, detailing and documentation when project loads spike." },
  { n: "02", title: "INTERIOR DESIGNERS", body: "3D modelling, rendering, and presentation-ready drawings that win client approvals faster." },
  { n: "03", title: "CONTRACTORS", body: "Coordinated shop drawings and site-level details delivered to tight construction schedules." },
  { n: "04", title: "DESIGN STUDIOS", body: "A reliable remote desk that scales with your studio — no HR overhead, no capacity ceiling." },
];

const services = [
  { n: "01", icon: "ruler", title: "2D WORKING DRAWINGS", body: "Precise, construction-ready floor plans, sections, elevations and details drawn to your firm's standards.", img: SERVICE_IMGS[0] },
  { n: "02", icon: "file-text", title: "INTERIOR DETAILING", body: "Joinery details, wall sections, custom millwork, and finish schedules — all coordinated with your specifications.", img: SERVICE_IMGS[1] },
  { n: "03", icon: "lamp-desk", title: "3D MODELLING", body: "Clean, production-grade models in SketchUp, Revit, or AutoCAD ready for visualisation or further development.", img: SERVICE_IMGS[2] },
  { n: "04", icon: "box", title: "RENDERING", body: "Photorealistic renders and mood-matched visualisations produced to your brief and timeline.", img: SERVICE_IMGS[3] },
  { n: "05", icon: "compass", title: "ARCHITECTURAL DRAWINGS", body: "Permit-level site plans, building sections, and facade drawings prepared for local authority submission.", img: SERVICE_IMGS[4] },
  { n: "06", icon: "layers", title: "PRESENTATION DRAWINGS", body: "Elegant presentation sets — hand-drafted in style or fully digital — designed to impress end clients.", img: SERVICE_IMGS[5] },
];

const workflow = [
  "Send your brief, drawings, or scope via email",
  "StudioDesk reviews and confirms scope & timeline",
  "Work begins — daily updates as needed",
  "Drafts shared for your review and redlines",
  "Final files delivered to your preferred format",
];

const benefits = [
  "FAST TURNAROUND", "NDA-PROTECTED", "REVIT · AUTOCAD · SKETCHUP", "HOURLY OR PACKAGE BILLING",
];

const plans = [
  {
    label: "01 — DAILY SUPPORT",
    price: "₹2,500",
    hours: "8 HOURS OF DESIGN SUPPORT",
    period: "/ Day",
    features: ["Architectural drawings", "Working drawings", "Interior detailing", "3D modelling", "Rendering", "Presentation drawings"],
    bestFor: "Short-term workload & urgent project support",
    cta: "BOOK A DAY",
    bg: "bg-white border border-[#e1d8cf]",
    textColor: "text-[#242424]",
    divider: "bg-[#ded4ca]",
    featured: false,
  },
  {
    label: "02 — WEEKLY SUPPORT",
    price: "₹8,500",
    hours: "40 HOURS OF DESIGN SUPPORT",
    period: "/ Week",
    features: ["All core design services", "Dedicated project support", "Multiple deliverables", "Priority workflow", "Remote collaboration"],
    bestFor: "Projects requiring continuous support",
    cta: "START A WEEK",
    bg: "bg-[#e8754f]",
    textColor: "text-white",
    divider: "bg-white/40",
    featured: true,
  },
  {
    label: "03 — MONTHLY SUPPORT",
    price: "₹25,000",
    hours: "100 HOURS OF DESIGN SUPPORT",
    period: "/ Month",
    features: ["Ongoing design support", "Multiple projects", "Dedicated workflow", "Priority support", "Regular coordination"],
    bestFor: "Studios with recurring design workload",
    cta: "PARTNER WITH US",
    bg: "bg-[#efe7de] border border-[#e1d8cf]",
    textColor: "text-[#242424]",
    divider: "bg-[#ded4ca]",
    featured: false,
  },
];

const whyItems = [
  { title: "ARCHITECTURE-TRAINED TEAM", body: "Every member of the StudioDesk team holds a degree in architecture or interior design — no offshore generalists." },
  { title: "SOFTWARE AGNOSTIC", body: "We work in AutoCAD, Revit, SketchUp, Enscape, Lumion, and Adobe Suite. Send your files as-is." },
  { title: "CONFIDENTIAL BY DEFAULT", body: "All projects are covered by a mutual NDA. Your client relationships and intellectual property stay yours." },
  { title: "ASYNCHRONOUS WORKFLOW", body: "Submit work by end of day, receive deliverables by morning. No timezone battles, no calls required." },
  { title: "TRANSPARENT BILLING", body: "You know exactly what you are paying for. Time-tracked to 15-minute intervals with monthly summaries." },
];

const steps = [
  { n: "01", title: "BRIEF US", body: "Share your project files, scope of work, and any reference standards or templates you use." },
  { n: "02", title: "CONFIRM SCOPE", body: "We review, ask any clarifying questions, and confirm the deliverables, timeline, and hour estimate." },
  { n: "03", title: "WE DELIVER", body: "Work proceeds with daily or milestone-based check-ins. You stay in control without managing the process." },
  { n: "04", title: "ITERATE & FINALISE", body: "Incorporate your redlines and receive final issue files in the format your project requires." },
];

const ownerPlans = [
  { title: "SINGLE ROOM", price: "₹4,999" },
  { title: "1BHK", price: "₹6,999" },
  { title: "2BHK", price: "₹9,999" },
  { title: "CUSTOM", price: "Talk to us →", highlight: true },
];

const faqs = [
  { q: "What software do you work in?", a: "We work in AutoCAD, Revit, SketchUp Pro, Enscape, Lumion, Adobe InDesign and Photoshop. Send your existing project files — we continue in your format." },
  { q: "How quickly can work start?", a: "For most requests we can begin within 24 hours of scope confirmation. For larger engagements we will agree a start date during the briefing call." },
  { q: "Do you sign NDAs?", a: "Yes. Every engagement is covered by a mutual non-disclosure agreement before any project files are shared." },
  { q: "How are hours tracked and billed?", a: "Hours are tracked to 15-minute intervals using time-tracking software. Monthly summaries are shared with your invoice." },
  { q: "Can I use hours across different projects?", a: "Yes. Your monthly hours can be split across multiple active projects with no restrictions." },
  { q: "What happens to unused hours?", a: "Unused hours roll over once to the following month. Custom and Enterprise plans can negotiate a quarterly pool instead." },
];

function NavLink({ href, label, onClick }: { href: string; label: string; onClick?: () => void }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="relative text-[.74rem] tracking-[.1em] uppercase font-bold text-[#242424] group"
    >
      {label}
      <span
        className="absolute left-0 right-0 -bottom-1.5 h-px bg-[#e8754f] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
      />
    </a>
  );
}

function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-[#c75d3e] tracking-[.18em] text-[.69rem] font-bold uppercase ${className}`}>
      {children}
    </p>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="border-b border-[#cfc3b8]">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center text-left py-5 focus-visible:outline-2 focus-visible:outline-[#e8754f] focus-visible:outline-offset-3"
        aria-expanded={open}
      >
        <span className="font-bold text-sm tracking-[.05em]">{q}</span>
        <span
          className="text-2xl leading-none transition-transform duration-300 ml-4 shrink-0"
          style={{ transform: open ? "rotate(45deg)" : "none" }}
        >
          +
        </span>
      </button>
      <div
        className="grid transition-all duration-300"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="pb-5 text-sm leading-6 text-[#625b55]">{a}</p>
        </div>
      </div>
    </article>
  );
}

export default function App() {
  useEffect(() => { document.title = "StudioDesk | Remote Architectural & Interior Design Support"; }, []);

  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<{ msg: string; ok: boolean } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!formRef.current) return;
    setSubmitting(true);
    setFormStatus(null);

    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: "New Project Requirement — StudioDesk",
      from_name: "StudioDesk Website",
      to_email: "studiodesk21@gmail.com",
      name: (formRef.current.elements.namedItem("name") as HTMLInputElement)?.value ?? "",
      company_name: (formRef.current.elements.namedItem("company_name") as HTMLInputElement)?.value ?? "",
      email: (formRef.current.elements.namedItem("email") as HTMLInputElement)?.value ?? "",
      phone: (formRef.current.elements.namedItem("phone") as HTMLInputElement)?.value ?? "",
      profession: (formRef.current.elements.namedItem("profession") as HTMLSelectElement)?.value ?? "",
      support_needed: (formRef.current.elements.namedItem("support_needed") as HTMLSelectElement)?.value ?? "",
      project_size: (formRef.current.elements.namedItem("project_size") as HTMLInputElement)?.value ?? "",
      timeline: (formRef.current.elements.namedItem("timeline") as HTMLInputElement)?.value ?? "",
      message: (formRef.current.elements.namedItem("message") as HTMLTextAreaElement)?.value ?? "",
    };

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (json.success) {
        setFormStatus({ msg: "Thank you — your project requirement has been received. StudioDesk will be in touch shortly.", ok: true });
        formRef.current.reset();
      } else {
        setFormStatus({ msg: "Could not send your enquiry. Please email studiodesk21@gmail.com directly.", ok: false });
      }
    } catch {
      setFormStatus({ msg: "Network error. Please email studiodesk21@gmail.com directly.", ok: false });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="font-sans text-[#242424] bg-[#f8f4ef]" style={{ fontFamily: '"DM Sans", sans-serif' }}>

      {/* HEADER */}
      <header className="w-full border-b border-[#ded4ca] bg-[#f8f4ef]/95 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 h-[76px] flex items-center justify-between gap-4">
          <a href="#home" className="shrink-0">
            <img src={studioLogo} alt="StudioDesk" className="h-10 w-auto" />
          </a>
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map(l => <NavLink key={l.href} href={l.href} label={l.label} />)}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center px-5 py-3 text-[.67rem] tracking-[.13em] font-bold uppercase text-white transition-all duration-300 hover:-translate-y-0.5"
              style={{ background: TERRA }}
            >
              Get Started
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden w-11 h-11 inline-flex items-center justify-center border border-[#242424]"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                {menuOpen
                  ? <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
                  : <><line x1="4" y1="8" x2="20" y2="8" /><line x1="4" y1="16" x2="20" y2="16" /></>}
              </svg>
            </button>
          </div>
        </div>
        {/* Mobile menu */}
        {menuOpen && (
          <nav className="lg:hidden border-t border-[#ded4ca] px-5 py-6 bg-[#f8f4ef] flex flex-col gap-1">
            {navLinks.map(l => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-[.74rem] tracking-[.1em] font-bold uppercase"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-4 w-full py-4 text-center text-[.68rem] tracking-[.14em] font-bold uppercase text-white"
              style={{ background: TERRA }}
            >
              Get Started
            </a>
          </nav>
        )}
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="w-full overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-12 pb-8 lg:pt-20 lg:pb-14 grid lg:grid-cols-[.95fr_1.05fr] gap-10 lg:gap-16 items-center">
            <div className="relative z-10">
              <p className="tracking-[.18em] text-[.69rem] font-bold uppercase flex items-center gap-3" style={{ color: TERRA }}>
                <span className="w-8 h-px" style={{ background: TERRA }} />
                REMOTE DESIGN SUPPORT
              </p>
              <h1
                className="mt-5 max-w-xl leading-[.95] tracking-[-0.05em]"
                style={{ fontFamily: '"Playfair Display", serif', fontSize: "clamp(3.2rem,7vw,6.2rem)" }}
              >
                Your Studio.<br />Extended.
              </h1>
              <p
                className="mt-7 text-2xl lg:text-3xl leading-snug max-w-md"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                Professional architectural & interior design support, on demand.
              </p>
              <p className="mt-5 text-[.97rem] leading-7 text-[#5d5752] max-w-xl">
                StudioDesk provides working drawings, detailing, 3D modelling, rendering, and presentation drawings — delivered remotely to architecture firms, interior designers, contractors, and design studios worldwide.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 px-6 py-4 text-[.7rem] tracking-[.13em] font-bold uppercase text-white transition-all duration-300 hover:-translate-y-0.5"
                  style={{ background: TERRA }}
                >
                  Start a Project
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" /></svg>
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center px-6 py-4 text-[.7rem] tracking-[.13em] font-bold uppercase border border-[#242424] transition-all duration-300 hover:bg-[#242424] hover:text-white hover:-translate-y-0.5"
                >
                  Our Services
                </a>
              </div>
            </div>
            {/* Hero image */}
            <div className="relative min-h-[420px] lg:min-h-[575px]">
              <div className="absolute inset-0 bg-[#e8ddd2] translate-x-4 translate-y-4" />
              <img
                src={HERO_IMG}
                alt="Architectural blueprints with drafting tools on a studio desk"
                className="relative z-10 w-full h-full min-h-[420px] lg:min-h-[575px] object-cover"
                style={{ filter: "saturate(.76) contrast(.98)" }}
              />
              <div className="absolute z-20 inset-0 pointer-events-none">
                <div className="absolute border border-white/70 top-[11%] left-[8%] w-[61%] h-[66%]" />
                <div className="absolute border border-white/70 top-[20%] right-[9%] w-[34%] h-[45%]" />
              </div>
              <div className="absolute z-30 bottom-6 left-6 lg:-left-8 bg-[#242424] text-white px-5 py-4 max-w-[178px] text-[.65rem] leading-5 tracking-[.15em] font-bold uppercase">
                Architecture &amp; Interior Design Experts
              </div>
              <div className="absolute z-30 right-6 top-6 w-12 h-12" style={{ background: TERRA }} />
            </div>
          </div>
          <div className="border-y border-[#ded4ca]">
            <p
              className="max-w-7xl mx-auto px-5 lg:px-8 py-5 text-center text-xl lg:text-2xl italic"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              "The remote studio that works as hard as you do."
            </p>
          </div>
        </section>

        {/* WHO WE SUPPORT */}
        <section id="who-we-support" className="w-full max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28">
          <div className="max-w-2xl">
            <Eyebrow>Who We Support</Eyebrow>
            <h2
              className="mt-4 leading-[.95] tracking-[-0.05em]"
              style={{ fontFamily: '"Playfair Display", serif', fontSize: "clamp(2.5rem,5vw,4.6rem)" }}
            >
              Built for design professionals.
            </h2>
            <p className="mt-5 text-[#625b55] leading-7">
              StudioDesk works alongside professionals who need skilled, discreet drafting and design support — without the cost or commitment of a full-time hire.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {audienceCards.map((c, i) => (
              <article
                key={i}
                className={`${i % 2 === 0 ? "bg-[#efe7de]" : "bg-white"} p-7 min-h-[220px] flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_34px_rgba(36,36,36,.09)]`}
              >
                <span className="text-2xl" style={{ fontFamily: '"Playfair Display", serif', color: TERRA }}>{c.n}</span>
                <h3 className="mt-9 font-bold tracking-[.08em] text-sm">{c.title}</h3>
                <p className="mt-4 text-sm leading-6 text-[#615952]">{c.body}</p>
              </article>
            ))}
          </div>
          <a
            href="#contact"
            className="mt-9 inline-flex px-6 py-4 text-[.68rem] tracking-[.13em] font-bold uppercase border border-[#242424] transition-all duration-300 hover:bg-[#242424] hover:text-white hover:-translate-y-0.5"
          >
            Work With Us
          </a>
        </section>

        {/* SERVICES */}
        <section id="services" className="w-full bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div>
                <Eyebrow>Services</Eyebrow>
                <h2
                  className="mt-4 leading-[.95] tracking-[-0.05em]"
                  style={{ fontFamily: '"Playfair Display", serif', fontSize: "clamp(2.8rem,5vw,4.8rem)" }}
                >
                  What we deliver.
                </h2>
              </div>
              <p className="max-w-md text-[#625b55] leading-7">
                Every service is production-ready, delivered to your specifications, and formatted for immediate use in your project workflow.
              </p>
            </div>
            <div className="grid md:grid-cols-2 mt-12 border-t border-[#dcd3ca]">
              {services.map((s, i) => (
                <article
                  key={i}
                  className="py-7 pr-5 border-b border-[#dcd3ca] flex gap-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_34px_rgba(36,36,36,.09)]"
                >
                  <img src={s.img} alt={s.title} className="w-24 h-24 object-cover shrink-0" />
                  <span className="text-2xl shrink-0" style={{ fontFamily: '"Playfair Display", serif', color: TERRA }}>{s.n}</span>
                  <div>
                    <h3 className="font-bold text-sm tracking-[.08em]">{s.title}</h3>
                    <p className="text-sm leading-6 mt-2 text-[#625b55]">{s.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ADVANTAGE / WORKFLOW */}
        <section className="w-full bg-[#242424] py-20 lg:py-28 text-white">
          <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-14 lg:gap-24">
            <div>
              <Eyebrow className="text-[#e8754f]">The StudioDesk Advantage</Eyebrow>
              <h2
                className="mt-5 leading-[.95] tracking-[-0.05em]"
                style={{ fontFamily: '"Playfair Display", serif', fontSize: "clamp(2.8rem,5vw,4.8rem)" }}
              >
                Studio capacity without studio overhead.
              </h2>
              <p
                className="mt-9 text-2xl leading-snug text-[#f0ddd3]"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                Scale your output without growing your payroll.
              </p>
            </div>
            <div>
              <div className="border-l border-[#e8754f] pl-7 space-y-4">
                {workflow.map((w, i) => (
                  <div key={i}>
                    <p className="text-sm font-bold tracking-[.13em]">{w}</p>
                    {i < workflow.length - 1 && <span className="block mt-4" style={{ color: TERRA }}>↓</span>}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-x-5 gap-y-7 mt-12">
                {benefits.map((b, i) => (
                  <p key={i} className="border-t border-white/30 pt-4 text-[.68rem] tracking-[.12em] font-bold">{b}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PLANS */}
        <section id="plans" className="w-full max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28">
          <div className="text-center max-w-2xl mx-auto">
            <Eyebrow>Pricing Plans</Eyebrow>
            <h2
              className="mt-4 leading-[.95] tracking-[-0.05em]"
              style={{ fontFamily: '"Playfair Display", serif', fontSize: "clamp(2.8rem,5vw,4.8rem)" }}
            >
              Simple, transparent pricing.
            </h2>
            <p className="mt-5 text-[#625b55] leading-7">
              Choose a monthly plan that matches your project volume — or talk to us about a custom retainer.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4 mt-12">
            {plans.map((p, i) => (
              <article
                key={i}
                className={`${p.bg} ${p.textColor} p-8 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_34px_rgba(36,36,36,.09)]`}
              >
                <p className={`tracking-[.18em] text-[.69rem] font-bold uppercase ${p.featured ? "text-white/80" : "text-[#c75d3e]"}`}>{p.label}</p>
                <div className="mt-7 flex items-baseline gap-1">
                  <h3 className="text-4xl" style={{ fontFamily: '"Playfair Display", serif' }}>{p.price}</h3>
                  <span className={`text-sm font-medium ${p.featured ? "text-white/70" : "text-[#625b55]"}`}>{p.period}</span>
                </div>
                <p className={`mt-2 text-[.68rem] tracking-[.13em] font-bold ${p.featured ? "text-white/80" : "text-[#888]"}`}>{p.hours}</p>
                <div className={`h-px ${p.divider} my-7`} />
                <ul className="space-y-2.5 flex-1">
                  {p.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm">
                      <span className="mt-0.5 shrink-0" style={{ color: p.featured ? "rgba(255,255,255,.7)" : TERRA }}>—</span>
                      <span className={p.featured ? "text-white/90" : "text-[#625b55]"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className={`h-px ${p.divider} my-7`} />
                <p className={`text-[.68rem] tracking-[.1em] font-bold uppercase mb-5 ${p.featured ? "text-white/70" : "text-[#888]"}`}>
                  Best for: <span className={`font-normal normal-case tracking-normal text-sm ${p.featured ? "text-white/90" : "text-[#625b55]"}`}>{p.bestFor}</span>
                </p>
                <a
                  href="#contact"
                  className={`w-full py-3.5 text-center text-[.68rem] tracking-[.13em] font-bold uppercase transition-all duration-300 hover:-translate-y-0.5 ${
                    p.featured
                      ? "bg-white text-[#e8754f] hover:bg-[#f8f4ef]"
                      : "border border-[#242424] text-[#242424] hover:bg-[#242424] hover:text-white"
                  }`}
                >
                  {p.cta}
                </a>
              </article>
            ))}
          </div>
          <p className="text-center mt-7 text-sm text-[#625b55]">All plans include NDA coverage. Hours tracked to 15-min intervals.</p>
        </section>

        {/* WHY STUDIODESK */}
        <section className="w-full bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-[.8fr_1.2fr] gap-14">
            <div>
              <Eyebrow>Why StudioDesk</Eyebrow>
              <h2
                className="mt-4 leading-[.95] tracking-[-0.05em]"
                style={{ fontFamily: '"Playfair Display", serif', fontSize: "clamp(2.8rem,5vw,4.8rem)" }}
              >
                Designed for how design firms actually work.
              </h2>
              <p
                className="bg-[#242424] text-white italic text-xl leading-8 mt-9 p-7"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                "Not a freelancer platform. Not a staffing agency. A dedicated remote desk that understands the profession."
              </p>
            </div>
            <div className="divide-y divide-[#ded4ca]">
              {whyItems.map((w, i) => (
                <article key={i} className="py-5">
                  <h3 className="font-bold tracking-[.1em] text-sm">{w.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#625b55]">{w.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="w-full max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28">
          <div className="text-center">
            <Eyebrow>How It Works</Eyebrow>
            <h2
              className="mt-4 leading-[.95] tracking-[-0.05em]"
              style={{ fontFamily: '"Playfair Display", serif', fontSize: "clamp(2.8rem,5vw,4.8rem)" }}
            >
              Simple to start. Easy to run.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7 mt-12">
            {steps.map((s, i) => (
              <article key={i}>
                <span className="text-5xl" style={{ fontFamily: '"Playfair Display", serif', color: TERRA }}>{s.n}</span>
                <h3 className="mt-5 font-bold tracking-[.08em] text-sm">{s.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#625b55]">{s.body}</p>
              </article>
            ))}
          </div>
          <div className="text-center mt-12">
            <a
              href="#contact"
              className="inline-flex px-6 py-4 text-[.68rem] tracking-[.13em] font-bold uppercase border border-[#242424] transition-all duration-300 hover:bg-[#242424] hover:text-white hover:-translate-y-0.5"
            >
              Get Started
            </a>
          </div>
        </section>

        {/* OWNER PLANS SECTION */}
        <section className="w-full bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 lg:px-8 border border-[#ded4ca] p-7 md:p-12 lg:p-16">
            <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-12">
              <div>
                <Eyebrow>Design Packages</Eyebrow>
                <h2
                  className="mt-4 leading-[.95] tracking-[-0.05em]"
                  style={{ fontFamily: '"Playfair Display", serif', fontSize: "clamp(2.8rem,5vw,4.8rem)" }}
                >
                  Project-based packages.
                </h2>
                <p className="mt-6 text-2xl italic" style={{ fontFamily: '"Playfair Display", serif' }}>
                  Pay per project, not per month.
                </p>
                <p className="text-sm leading-7 mt-5 text-[#625b55]">
                  Prefer to engage StudioDesk on a per-project basis? Choose a package that matches your scope. Each package includes a scoping call, agreed deliverables list, and two rounds of revisions.
                </p>
              </div>
              <div>
                <div className="grid grid-cols-2 gap-3">
                  {ownerPlans.map((p, i) => (
                    <article
                      key={i}
                      className={`p-5 ${p.highlight ? "text-white" : "bg-[#efe7de] text-[#242424]"}`}
                      style={p.highlight ? { background: TERRA } : {}}
                    >
                      <h3 className="font-bold text-sm tracking-[.08em]">{p.title}</h3>
                      <p className="text-2xl mt-4" style={{ fontFamily: '"Playfair Display", serif' }}>{p.price}</p>
                    </article>
                  ))}
                </div>
                <p className="mt-7 text-sm leading-7 text-[#625b55]">
                  All packages include scoping, two revision rounds, and final issue in DWG, PDF, and high-res image formats.
                </p>
                <a
                  href="mailto:studiodesk21@gmail.com?subject=Design%20Package%20Enquiry"
                  className="inline-flex mt-7 px-6 py-4 text-[.68rem] tracking-[.13em] font-bold uppercase text-white transition-all duration-300 hover:-translate-y-0.5"
                  style={{ background: TERRA }}
                >
                  Enquire About a Package
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="w-full max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 lg:gap-24">
          <div>
            <Eyebrow>About StudioDesk</Eyebrow>
            <h2
              className="mt-4 leading-[.95] tracking-[-0.05em]"
              style={{ fontFamily: '"Playfair Display", serif', fontSize: "clamp(2.8rem,5vw,4.8rem)" }}
            >
              A remote studio with real expertise.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-[#524c47]">
              StudioDesk was founded by <strong>Architect Navyakanth</strong> and designers who spent years working inside busy practices — and saw firsthand how much time talented people waste on overflow drafting instead of design thinking. We built the service we wished existed: a skilled, discreet, always-available remote desk that integrates seamlessly into your workflow, speaks your language, and delivers to production standard.
            </p>
            <div className="flex flex-wrap gap-2 mt-9">
              {["AUTOCAD", "REVIT", "SKETCHUP", "LUMION", "ENSCAPE", "ADOBE SUITE"].map(tag => (
                <span key={tag} className="border border-[#242424] px-4 py-2 text-[.65rem] tracking-[.1em] font-bold">{tag}</span>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="w-full bg-[#efe7de] py-20 lg:py-28">
          <div className="max-w-4xl mx-auto px-5 lg:px-8">
            <Eyebrow className="text-center">Frequently Asked</Eyebrow>
            <h2
              className="mt-4 text-center leading-[.95] tracking-[-0.05em]"
              style={{ fontFamily: '"Playfair Display", serif', fontSize: "clamp(2.8rem,5vw,4.8rem)" }}
            >
              Common questions.
            </h2>
            <div className="mt-12 border-t border-[#cfc3b8]">
              {faqs.map((f, i) => <FaqItem key={i} q={f.q} a={f.a} />)}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="w-full bg-[#242424] text-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-[.75fr_1.25fr] gap-14">
            <div>
              <Eyebrow className="text-[#e8754f]">Start a Project</Eyebrow>
              <h2
                className="mt-4 leading-[.95] tracking-[-0.05em]"
                style={{ fontFamily: '"Playfair Display", serif', fontSize: "clamp(3rem,5vw,5rem)" }}
              >
                Let's talk drawings.
              </h2>
              <p className="mt-6 leading-7 text-[#ded5cd]">
                Tell us about your project and we'll get back to you within 24 hours with a scope confirmation and timeline.
              </p>
              <div className="mt-12 space-y-5 text-sm">
                <div>
                  <p className="tracking-[.18em] text-[.69rem] font-bold uppercase" style={{ color: TERRA }}>Email</p>
                  <a href="mailto:studiodesk21@gmail.com" className="inline-block mt-2 underline underline-offset-4">studiodesk21@gmail.com</a>
                </div>
                <div>
                  <p className="tracking-[.18em] text-[.69rem] font-bold uppercase" style={{ color: TERRA }}>Phone</p>
                  <a href="tel:8074549485" className="inline-block mt-2 underline underline-offset-4">+91 80745 49485</a>
                </div>
                <p className="text-[#ded5cd] leading-6 text-sm">
                  We respond to all enquiries within one business day. For urgent project briefs, mention your deadline in the message.
                </p>
              </div>
            </div>
            <form ref={formRef} onSubmit={handleSubmit} className="bg-[#f8f4ef] text-[#242424] p-6 md:p-9" noValidate>
              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  { id: "name", label: "Your Name *", type: "text", required: true },
                  { id: "company_name", label: "Company / Studio", type: "text" },
                  { id: "email", label: "Email Address *", type: "email", required: true },
                  { id: "phone", label: "Phone Number *", type: "tel", required: true },
                ].map(f => (
                  <div key={f.id}>
                    <label className="text-xs font-bold tracking-[.08em]" htmlFor={f.id}>{f.label}</label>
                    <input
                      id={f.id}
                      name={f.id}
                      type={f.type}
                      required={f.required}
                      className="w-full mt-2 bg-white border border-[#d8cec4] p-3.5 text-sm focus:outline-2 focus:outline-[#e8754f] focus:outline-offset-1 focus:border-[#e8754f]"
                      style={{ fontFamily: '"DM Sans", sans-serif' }}
                    />
                  </div>
                ))}
                <div>
                  <label className="text-xs font-bold tracking-[.08em]" htmlFor="profession">Profession *</label>
                  <select
                    id="profession"
                    name="profession"
                    required
                    className="w-full mt-2 bg-white border border-[#d8cec4] p-3.5 text-sm focus:outline-2 focus:outline-[#e8754f]"
                    style={{ fontFamily: '"DM Sans", sans-serif' }}
                  >
                    <option value="">Select one</option>
                    <option>Architect</option>
                    <option>Interior Designer</option>
                    <option>Contractor</option>
                    <option>Design Studio</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold tracking-[.08em]" htmlFor="support_needed">Support Needed *</label>
                  <select
                    id="support_needed"
                    name="support_needed"
                    required
                    className="w-full mt-2 bg-white border border-[#d8cec4] p-3.5 text-sm focus:outline-2 focus:outline-[#e8754f]"
                    style={{ fontFamily: '"DM Sans", sans-serif' }}
                  >
                    <option value="">Select one</option>
                    <option>2D Drawings</option>
                    <option>Working Drawings</option>
                    <option>Interior Detailing</option>
                    <option>3D Modelling</option>
                    <option>Rendering</option>
                    <option>Architectural Drawings</option>
                    <option>Presentation Drawings</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5 mt-5">
                <div>
                  <label className="text-xs font-bold tracking-[.08em]" htmlFor="project_size">Project Size / Area</label>
                  <input
                    id="project_size"
                    name="project_size"
                    type="text"
                    placeholder="e.g. 2,400 sq ft"
                    className="w-full mt-2 bg-white border border-[#d8cec4] p-3.5 text-sm focus:outline-2 focus:outline-[#e8754f]"
                    style={{ fontFamily: '"DM Sans", sans-serif' }}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold tracking-[.08em]" htmlFor="timeline">Timeline / Deadline</label>
                  <input
                    id="timeline"
                    name="timeline"
                    type="text"
                    placeholder="e.g. 2 weeks"
                    className="w-full mt-2 bg-white border border-[#d8cec4] p-3.5 text-sm focus:outline-2 focus:outline-[#e8754f]"
                    style={{ fontFamily: '"DM Sans", sans-serif' }}
                  />
                </div>
              </div>
              <div className="mt-5">
                <label className="text-xs font-bold tracking-[.08em]" htmlFor="message">Project Brief / Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full mt-2 bg-white border border-[#d8cec4] p-3.5 text-sm focus:outline-2 focus:outline-[#e8754f]"
                  style={{ fontFamily: '"DM Sans", sans-serif' }}
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="mt-6 w-full py-4 text-[.7rem] tracking-[.13em] font-bold uppercase text-white transition-all duration-300 disabled:opacity-65"
                style={{ background: TERRA, fontFamily: '"DM Sans", sans-serif' }}
              >
                {submitting ? "Sending…" : "Send Project Requirement"}
              </button>
              {formStatus && (
                <p className={`mt-4 text-sm leading-6 ${formStatus.ok ? "text-[#23754d]" : "text-[#b44d32]"}`} aria-live="polite">
                  {formStatus.msg}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="w-full bg-[#171717] text-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-12 grid md:grid-cols-[1.2fr_.8fr_.8fr] gap-10">
          <div>
            <img src={studioLogo} alt="StudioDesk" className="h-10 w-auto brightness-0 invert" />
            <p className="italic mt-5 text-lg text-[#e7ddd4]" style={{ fontFamily: '"Playfair Display", serif' }}>
              Remote design support for architecture &amp; interiors.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-y-3 text-sm">
            {navLinks.map(l => (
              <a key={l.href} href={l.href} className="hover:underline">{l.label}</a>
            ))}
          </nav>
          <div className="text-sm leading-7">
            <a href="mailto:studiodesk21@gmail.com" className="block hover:underline">studiodesk21@gmail.com</a>
            <a href="tel:8074549485" className="block hover:underline">+91 80745 49485</a>
            <div className="flex gap-4 mt-4">
              <a href="https://www.instagram.com/studio_desk_21?igsi=am9udjZ6bHdwa2lw" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Instagram</a>
              <a href="https://www.linkedin.com/in/studio-desk-860b4a42a" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">LinkedIn</a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/15">
          <p className="max-w-7xl mx-auto px-5 lg:px-8 py-5 text-[.65rem] tracking-[.14em] text-[#a9a19a]">
            © {new Date().getFullYear()} StudioDesk. All rights reserved. Remote Architectural &amp; Interior Design Support.
          </p>
        </div>
      </footer>
    </div>
  );
}
