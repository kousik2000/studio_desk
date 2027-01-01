import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArchitectProfile, FeaturedProjects } from "./Portfolio";
import {
  commercial, combined, construction, constructionInclusions, constructionTerms, interiors, interiorTerms,
  residentialTerms, rupees, services, type ProjectPackage, type ProjectType, type Service,
} from "./packages";

const shell = "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12";
const section = "scroll-mt-24 py-16 lg:py-24";
const serif = { fontFamily: 'var(--font-display)' };
const heading = "text-section tracking-[-.025em] text-balance";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a24a32]";
const darkFocus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8754f]";
const action = "inline-flex min-h-11 items-center justify-center gap-3 border px-4 py-3 text-caption font-bold transition-colors";
const primary = `${action} ${focus} border-[#e8754f] bg-[#e8754f] text-[#242424] hover:border-[#242424] hover:bg-[#242424] hover:text-white`;
const secondary = `${action} ${focus} border-[#242424] text-[#242424] hover:bg-[#242424] hover:text-white`;
const accent = "text-sm font-bold uppercase tracking-[.11em]";
const field = `${focus} mt-2 min-h-11 w-full rounded-none border border-[#b6a89b] bg-white px-3 py-2 text-base text-[#242424]`;
const email = "studiodesk21@gmail.com";

const serviceCards = [
  { title: "Architecture & Planning", text: "Turn your brief into a practical layout that makes the most of your site and the way you want to use it.", icon: "plan" },
  { title: "Engineering Coordination", text: "Coordinate structural and building services requirements with the design before work starts on site.", icon: "engineering" },
  { title: "Construction", text: "Build to the agreed drawings, specifications and scope, with progress updates as work moves forward.", icon: "build" },
  { title: "Interior Design & Fit-Out", text: "Plan the finishes, lighting and fitted elements that make your home or commercial space work day to day.", icon: "interior" },
] as const;

const steps = [
  ["Consultation & brief", "Share your property details, priorities and budget so we can decide what your project needs."],
  ["Design & budget alignment", "Review the design, coordinate engineering requirements and confirm the scope and budget before execution."],
  ["Construction or fit-out", "We carry out the agreed works and keep you informed as the project progresses."],
  ["Walkthrough & handover", "Walk through the finished space with us, review the agreed work and prepare for handover."],
];

const faqs = [
  ["Are there packages for both homes and commercial spaces?", "Yes. Residential packages have published starting prices. Commercial Design & Planning, Interior Fit-Out, and End-to-End Design & Build are quoted after reviewing your brief."],
  ["Do the residential prices include GST?", `No. Applicable GST is extra. ${residentialTerms}`],
  ["Is there a minimum area for construction?", "Yes. Construction-only packages and the combined Standard Construction + 2 BHK Interiors package require at least 2,000 sq ft of built-up area."],
  ["Are fitted interiors included in construction?", "Fitted interiors are separate from construction-only packages. The combined package includes the specified 2 BHK interiors. Existing-home interiors can also be requested separately."],
  ["What should I share to get a quote?", "Tell us where the project is, the approximate area, what you want to do, and your budget and timeline if known. Mention any existing plans in your brief."],
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" className="shrink-0"><path d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h15m-6-6 6 6-6 6"} /></svg>;
}

function ServiceIcon({ name }: { name: typeof serviceCards[number]["icon"] }) {
  const paths = {
    plan: "M4 4h16v16H4zM4 11h7v9m0-9h5m0 0v-3",
    engineering: "M3 18 12 5l9 13H3zm4.5-6.5 9 0M12 5v13",
    build: "M3 19h18M5 19V9h14v10M5 14h14M9 9V5h6v4M9 14v5m6-5v5",
    interior: "M4 15h16v5H4zm2 0V8h12v7m-7-7v7M6 20v2m12-2v2",
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.3"><path d={paths[name]} /></svg>;
}

function Intro({ label, title, children, dark }: { label: string; title: string; children?: ReactNode; dark?: boolean }) {
  return <div className="max-w-2xl">
    <p className={`${accent} ${dark ? "text-[#f4a589]" : "text-[#94422e]"}`}>{label}</p>
    <h2 style={serif} className={`${heading} mt-3`}>{title}</h2>
    {children && <p className={`mt-4 max-w-xl text-copy ${dark ? "text-[#e9ded4]" : "text-[#574e47]"}`}>{children}</p>}
  </div>;
}

function Hero() {
  const [imageFailed, setImageFailed] = useState(false);
  return <section id="home" className="scroll-mt-24 bg-[#f8f4ef] pt-10 lg:pt-16">
    <div className={`${shell} grid items-center gap-8 pb-9 md:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-14 lg:pb-13`}>
      <div>
        <p className={`${accent} flex items-center gap-3 text-[#94422e]`}><span aria-hidden="true" className="h-px w-6 shrink-0 bg-[#a24a32]" />Architect-led design &amp; build</p>
        <h1 style={serif} className="mt-5 text-display tracking-[-.035em]">Design and construction, <em className="mt-2 block text-[.84em] leading-[1.04] text-[#94422e]">from first plans to final handover.</em></h1>
        <p className="mt-5 max-w-lg text-copy text-[#574e47]">StudioDesk brings architecture, engineering, construction and interior design together under one roof. We help homeowners and commercial clients create thoughtfully designed spaces within their budget.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#contact" className={primary}>Discuss Your Project <Arrow /></a>
          <a href="/portfolio" className={secondary}>Explore Portfolio <Arrow diagonal /></a>
        </div>
      </div>
      <figure className="relative grid aspect-[1600/1600] min-w-0 place-items-center overflow-hidden bg-[#e4d7cb]">
        {!imageFailed ? <img src={`${import.meta.env.BASE_URL}landing_page_image.png`} width={1600} height={893} onError={() => setImageFailed(true)} fetchPriority="high" alt="Architectural render of a three-storey home with terracotta panels and a gated entry" className="absolute inset-0 size-full object-contain" /> : <span className="p-4 text-center text-caption text-[#574e47]">Image unavailable</span>}
      </figure>
    </div>
    <div className="bg-[#242424] text-[#f8f4ef]">
      <ul className={`${shell} grid grid-cols-2 gap-x-4 gap-y-4 py-5 text-sm font-bold sm:grid-cols-4 sm:py-6`}>
        {["Architecture", "Engineering", "Construction", "Interiors"].map((item, i) => <li key={item} className="flex items-center gap-2"><span aria-hidden="true" className="text-[#f4a589]">0{i + 1} /</span>{item}</li>)}
      </ul>
    </div>
  </section>;
}

function PackageCard({ pack, onSelect, highlight = false }: { pack: ProjectPackage; onSelect: (pack: ProjectPackage) => void; highlight?: boolean }) {
  const Title = highlight || pack.type === "Commercial" ? "h4" : "h5";
  return <article className={`flex min-w-0 flex-col border p-5 lg:p-6 ${highlight ? "border-[#d5a38f] bg-[#f4e5dc]" : "border-[#d9cbbf] bg-[#fffdf9]"}`}>
    <Title style={serif} className="text-subheading">{pack.name}</Title>
    {pack.price !== undefined ? <p className="mt-3 flex flex-wrap items-baseline gap-x-2 text-caption text-[#574e47]"><span>From</span><strong className="text-2xl font-extrabold tracking-tight tabular-nums text-[#242424]">{rupees(pack.price)}</strong>{pack.unit && <span>/ {pack.unit}</span>}</p> : <p className="mt-3 text-caption font-bold text-[#94422e]">Quoted to suit your scope</p>}
    {pack.description && <p className="mt-3 text-copy text-[#574e47]">{pack.description}</p>}
    {pack.facts && <dl className="my-4 text-caption">{pack.facts.map(([label, value]) => <div key={label} className="flex flex-wrap justify-between gap-x-3 gap-y-1 border-t border-[#ded4ca] py-2"><dt>{label}</dt><dd className="font-bold tabular-nums">{value}</dd></div>)}</dl>}
    <div className="mt-auto pt-3"><button type="button" className={`${secondary} w-full justify-between`} onClick={() => onSelect(pack)} aria-label={`${pack.type === "Commercial" ? "Request a quote" : "Enquire"}: ${pack.name}`}>{pack.type === "Commercial" ? "Request a Quote" : "Enquire About This Package"} <Arrow /></button></div>
  </article>;
}

function PackageGroup({ title, terms, packs, children, onSelect }: { title: string; terms: string; packs: ProjectPackage[]; children?: ReactNode; onSelect: (pack: ProjectPackage) => void }) {
  return <div className="mt-8 border-t border-[#d9cbbf] pt-6">
    <h4 style={serif} className="text-subheading">{title}</h4>
    <p className="mt-2 max-w-3xl text-copy text-[#574e47]">{terms}</p>
    <div className="mt-4 grid gap-3 md:grid-cols-3">{packs.map(pack => <PackageCard key={pack.id} pack={pack} onSelect={onSelect} />)}</div>
    {children}
  </div>;
}

function Packages({ onSelect }: { onSelect: (pack: ProjectPackage) => void }) {
  return <section id="plans" className={`${section} bg-[#f0e7dd]`}>
    <div className={shell}>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <Intro label="Project packages" title="Choose the scope you need.">Compare starting prices for your home, or request a tailored quote for a commercial space.</Intro>
        <nav aria-label="Package sections" className="flex flex-wrap gap-2"><a href="#residential-packages" className={secondary}>Residential <Arrow /></a><a href="#commercial-packages" className={secondary}>Commercial <Arrow /></a></nav>
      </div>
      <div id="residential-packages" className="mt-10 scroll-mt-24">
        <h3 style={serif} className="text-3xl tracking-tight sm:text-4xl">Residential packages</h3>
        <p className="mt-2 text-sm font-bold text-[#94422e]">Starting prices · Applicable GST extra</p>
        <PackageGroup title="Interiors for an existing home" terms={interiorTerms} packs={interiors} onSelect={onSelect} />
        <PackageGroup title="Construction only" terms={constructionTerms} packs={construction} onSelect={onSelect}>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-[#574e47]">{constructionInclusions}</p>
        </PackageGroup>
        <div className="mt-6"><PackageCard pack={combined} onSelect={onSelect} highlight /></div>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-[#574e47]">{residentialTerms}</p>
      </div>
      <div id="commercial-packages" className="mt-13 scroll-mt-24 border-t border-[#cdbeb0] pt-8">
        <h3 style={serif} className="text-3xl tracking-tight sm:text-4xl">Commercial packages</h3>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[#574e47]">Tell us how the space needs to work for your business. We’ll propose a scope and quote based on your brief.</p>
        <div className="mt-5 grid gap-3 md:grid-cols-3">{commercial.map(pack => <PackageCard key={pack.id} pack={pack} onSelect={onSelect} />)}</div>
      </div>
    </div>
  </section>;
}

const inputFields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name", required: true },
  { name: "email", label: "Email address", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", required: true },
  { name: "project_location", label: "Project location", type: "text", required: true },
  { name: "built_up_area", label: "Approximate built-up area", type: "text", placeholder: "e.g. 2,400 sq ft" },
  { name: "budget", label: "Estimated budget", type: "text" },
  { name: "timeline", label: "Desired timeline", type: "text" },
] as const;

type Selection = { projectType: ProjectType | ""; service: Service | ""; pack?: ProjectPackage };
const emptySelection: Selection = { projectType: "", service: "" };

function EnquiryForm({ accessKey, selection, onChange, headingRef }: {
  accessKey: string;
  selection: Selection;
  onChange: (value: Selection) => void;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const inFlight = useRef(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = Object.fromEntries(new FormData(form));
    inFlight.current = true;
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...values, access_key: accessKey, from_name: "StudioDesk Website", to_email: email,
          subject: "New Project Enquiry — StudioDesk", ...(selection.pack ? { selected_package: selection.pack.name } : {}),
        }),
      });
      if (!response.ok || !(await response.json()).success) throw new Error("Submission not confirmed");
      form.reset();
      onChange(emptySelection);
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  }
  const renderInput = (input: typeof inputFields[number]) => <label key={input.name} className="block min-w-0 text-sm font-bold" htmlFor={input.name}>
    {input.label} {"required" in input ? "*" : <span className="font-normal text-[#574e47]">(optional)</span>}
    <input className={field} id={input.name} name={input.name} type={input.type} required={"required" in input} autoComplete={"autoComplete" in input ? input.autoComplete : undefined} placeholder={"placeholder" in input ? input.placeholder : undefined} />
  </label>;

  return <section id="contact" className={`${section} bg-[#242424] text-[#f8f4ef]`}>
    <div className={`${shell} grid items-start gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-14`}>
      <div>
        <p className={`${accent} text-[#f4a589]`}>Start a project</p>
        <h2 ref={headingRef} tabIndex={-1} style={serif} className={`${heading} ${darkFocus} mt-3`}>Tell us what you’d like to build.</h2>
        <p className="mt-5 max-w-md leading-7 text-[#e9ded4]">Share a little about your property and what you have in mind. We’ll use your brief to discuss the right scope and next steps.</p>
        <div className="mt-6 flex flex-col items-start gap-2 text-sm">
          <a href={`mailto:${email}`} className={`${darkFocus} inline-flex min-h-11 items-center underline underline-offset-4`}>{email}</a>
          <a href="tel:+918074549485" className={`${darkFocus} inline-flex min-h-11 items-center underline underline-offset-4`}>+91 80745 49485</a>
          <a href="https://wa.me/918074549485" target="_blank" rel="noopener noreferrer" className={`${action} ${darkFocus} border-[#b8a595] hover:bg-white hover:text-[#242424]`}>Connect on WhatsApp <Arrow diagonal /></a>
        </div>
      </div>
      <form onSubmit={submit} aria-label="Project enquiry" aria-busy={status === "sending"} className="min-w-0 bg-[#f8f4ef] p-5 text-[#242424] sm:p-7">
        <p className="mb-4 text-sm text-[#574e47]">Fields marked * are required.</p>
        {selection.pack && <div className="mb-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border border-[#d5a38f] bg-[#f4e5dc] p-3 text-sm"><p aria-live="polite"><strong>Selected package:</strong> {selection.pack.name}</p><button type="button" disabled={status === "sending"} onClick={() => { onChange({ ...selection, pack: undefined }); document.getElementById("project_type")?.focus(); }} className={`${focus} min-h-11 px-2 font-bold underline underline-offset-4`}>Remove package</button></div>}
        <fieldset disabled={status === "sending"} className="min-w-0">
          <div className="grid gap-4 sm:grid-cols-2">
            {inputFields.slice(0, 4).map(renderInput)}
            <label className="min-w-0 text-sm font-bold" htmlFor="project_type">Project type *
              <select name="project_type" id="project_type" required value={selection.projectType} className={field} onChange={event => {
                const projectType = event.target.value as Selection["projectType"];
                onChange({ ...selection, projectType, pack: selection.pack?.type === projectType ? selection.pack : undefined });
              }}><option value="">Select a project type</option><option>Residential</option><option>Commercial</option></select>
            </label>
            <label className="min-w-0 text-sm font-bold" htmlFor="service">Service needed *
              <select name="service" id="service" required value={selection.service} className={field} onChange={event => {
                const service = event.target.value as Selection["service"];
                onChange({ ...selection, service, pack: selection.pack?.service === service ? selection.pack : undefined });
              }}><option value="">Select a service</option>{services.map(service => <option key={service}>{service}</option>)}</select>
            </label>
            {inputFields.slice(4).map(renderInput)}
            <label htmlFor="message" className="block min-w-0 text-sm font-bold sm:col-span-2">Project brief <span className="font-normal text-[#574e47]">(optional)</span><textarea id="message" name="message" rows={4} className={field} /></label>
          </div>
          <button type="submit" className={`${primary} mt-4 w-full disabled:cursor-wait`}>{status === "sending" ? "Sending enquiry…" : "Send Project Enquiry"} <Arrow /></button>
        </fieldset>
        <div aria-live="polite" aria-atomic="true" className="text-sm">
          {status === "success" && <p className="mt-3 text-[#1f6547]">Thanks. Your enquiry has been sent to StudioDesk.</p>}
          {status === "error" && <p className="mt-3 text-[#963921]">We couldn’t send your enquiry. Please try again or email <a className={`${focus} break-all underline`} href={`mailto:${email}`}>{email}</a>.</p>}
        </div>
      </form>
    </div>
  </section>;
}

export default function ClientHome({ accessKey }: { accessKey: string }) {
  const [selection, setSelection] = useState<Selection>(emptySelection);
  const headingRef = useRef<HTMLHeadingElement>(null);
  function selectPackage(pack: ProjectPackage) {
    setSelection({ projectType: pack.type, service: pack.service, pack });
    headingRef.current?.focus({ preventScroll: true });
    document.getElementById("contact")?.scrollIntoView({ block: "start" });
  }
  return <>
    <Hero />
    <section id="services" className={`${section} bg-[#fffdf9]`}>
      <div className={shell}>
        <Intro label="What we do" title="Four disciplines. One team.">From a new home to a commercial fit-out, we coordinate the people and decisions that take your project from paper to site.</Intro>
        <div className="mt-8 grid grid-cols-1 border-t border-[#ded4ca] sm:grid-cols-2 lg:grid-cols-4">
          {serviceCards.map((item, i) => <article key={item.title} className="border-b border-[#ded4ca] px-1 py-5 sm:px-4 lg:border-r lg:last:border-r-0">
            <div className="flex items-center justify-between text-[#94422e]"><ServiceIcon name={item.icon} /><span className={accent}>0{i + 1}</span></div>
            <h3 style={serif} className="mt-4 text-subheading">{item.title}</h3><p className="mt-2 text-copy text-[#574e47]">{item.text}</p>
          </article>)}
        </div>
      </div>
    </section>
    <FeaturedProjects />
    <Packages onSelect={selectPackage} />
    <section id="how-it-works" className={`${section} bg-[#242424] text-[#f8f4ef]`}>
      <div className={shell}>
        <Intro label="How it works" title="From brief to handover." dark>Know what happens next, whether you’re planning a new build or fitting out an existing space.</Intro>
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, text], i) => <li key={title} className="border-t border-[#89766a] pt-4"><p className={`${accent} text-[#f4a589]`}>0{i + 1}</p><h3 style={serif} className="mt-3 text-subheading">{title}</h3><p className="mt-2 text-copy text-[#e9ded4]">{text}</p></li>)}
        </ol>
      </div>
    </section>
    <div id="about" className="scroll-mt-24"><ArchitectProfile /></div>
    <section className={`${section} border-t border-[#ded4ca] bg-[#f8f4ef]`} aria-label="Frequently asked questions">
      <div className={`${shell} grid gap-7 lg:grid-cols-[.75fr_1.25fr] lg:gap-12`}>
        <Intro label="Frequently asked" title="Before you start." />
        <div className="border-t border-[#d9cbbf]">{faqs.map(([question, answer]) => <details key={question} className="group border-b border-[#d9cbbf]">
          <summary className={`${focus} flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-bold [&::-webkit-details-marker]:hidden`}>{question}<span aria-hidden="true" className="shrink-0 text-xl text-[#94422e] group-open:hidden">+</span><span aria-hidden="true" className="hidden shrink-0 text-xl text-[#94422e] group-open:inline">−</span></summary><p className="pb-4 text-sm leading-6 text-[#574e47]">{answer}</p>
        </details>)}</div>
      </div>
    </section>
    <EnquiryForm accessKey={accessKey} selection={selection} onChange={setSelection} headingRef={headingRef} />
  </>;
}
