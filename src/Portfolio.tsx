import { useEffect, useRef, useState, type ReactNode } from "react";
import projects from "./projects.json";

type Project = (typeof projects)[number];
type ProjectImage = Project["images"][number];
type Route = { project?: Project; missing?: boolean };

const root = "/portfolio";
const media = "/portfolio-media/";
const wrap = "mx-auto w-full max-w-7xl px-5 lg:px-8";
const serif = { fontFamily: 'var(--font-display)' };
const large = "text-display tracking-[-.035em] text-balance";
const sectionTitle = "text-section tracking-[-.025em] text-balance";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9e452d]";
const lightFocus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8754f]";
const link = `${focus} inline-flex min-h-11 items-center gap-3 text-sm font-bold underline-offset-4 hover:underline`;
const button = `${focus} inline-flex min-h-11 items-center justify-center gap-4 border border-[#242424] px-5 py-3 text-sm font-bold transition-colors hover:bg-[#242424] hover:text-white`;
const subtitle = "From architectural concepts to executed spaces, explore our approach to design, detailing and execution.";
const categories = ["All Projects", "Residential", "Architecture", "Commercial", "Hospitality", "Community Spaces"];
const category = (project: Project) => ({ Workplace: "Commercial", Community: "Community Spaces" })[project.category] ?? project.category;
const pathFor = (project: Project) => `${root}/${project.slug}`;
const numberFor = (project: Project) => String(projects.indexOf(project) + 1).padStart(2, "0");
const hasSite = (project: Project) => project.images.some(image => image.type === "Site photo");
const detailParts = (project: Project) => project.details.split(/\s+\/\s+/).filter(value => !/^(Hyderabad|Vijayawada)$/i.test(value));
const imageType = (image: ProjectImage) => image.type === "Site photo" ? "On-Site Progress" : image.type === "Plan" ? "Plan" : "3D Render";

export function getPortfolioRoute(pathname: string): Route | null {
  const path = pathname.replace(/\/+$/, "");
  if (path === root) return {};
  if (!path.startsWith(`${root}/`)) return null;
  const project = projects.find(item => pathFor(item) === path);
  return project ? { project } : { missing: true };
}

function Mark({ children }: { children: ReactNode }) {
  return <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[.13em] text-[#974029]"><span aria-hidden="true" className="h-px w-7 shrink-0 bg-[#e8754f]" />{children}</p>;
}

function Arrow({ direction = "out" }: { direction?: "out" | "left" | "right" | "close" | "zoom" }) {
  const shape = { out: "M5 15 15 5M5 5h10v10", left: "M16 10H4m6-6-6 6 6 6", right: "M4 10h12m-6-6 6 6-6 6", close: "m5 5 10 10M15 5 5 15", zoom: "M7 3H3v4m10-4h4v4M3 13v4h4m10-4v4h-4" };
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" className="shrink-0"><path d={shape[direction]} /></svg>;
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.08 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`${className} ${visible ? "motion-safe:animate-[portfolio-reveal_550ms_ease-out]" : ""}`}>{children}</div>;
}

function WorkImage({ src, alt, full = false, eager = false, className = "" }: {
  src: string; alt: string; full?: boolean; eager?: boolean; className?: string;
}) {
  const [failed, setFailed] = useState("");
  const original = `${media}${src}`;
  const source = full || src.endsWith("-plan.jpg") ? original : original.replace(/\.jpg$/, ".webp");
  const active = failed === source ? original : source;
  return (
    <div className={`relative grid place-items-center overflow-hidden bg-[#eee7df] ${className}`}>
      {failed === original
        ? <span role="img" aria-label={`${alt} unavailable`} className="p-4 text-center text-sm text-[#524a43]">Image unavailable</span>
        : <img src={active} alt={alt} className="h-full w-full object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover/image:scale-[1.015]" loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setFailed(active)} />}
    </div>
  );
}

function ProjectCard({ project, eager }: { project: Project; eager?: boolean }) {
  const cover = project.images.find(image => image.src === project.cover);
  return (
    <Reveal>
      <article className="border-b border-[#ded4ca]">
        <a className={`group/image block ${focus}`} href={pathFor(project)}>
          <WorkImage src={project.cover} alt={cover?.alt ?? project.title} eager={eager} className="aspect-[16/10]" />
          <div className="flex items-start justify-between gap-3 py-5">
            <div className="min-w-0">
              <p className="text-sm font-bold text-[#974029]"><span className="tabular-nums">{numberFor(project)}</span> <span aria-hidden="true" className="mx-1">/</span> {category(project)}</p>
              <h3 style={serif} className="mt-2 text-subheading tracking-[-.015em]">{project.title}</h3>
              <p className="mt-2 text-caption text-[#574e47]">{detailParts(project).join(" · ")}</p>
              {hasSite(project) && <p className="mt-3 inline-flex items-center gap-2 border border-[#d6b7a8] px-2.5 py-1 text-xs font-bold text-[#974029]"><span className="h-1.5 w-1.5 bg-[#e8754f]" aria-hidden="true" />Site Photos Available</p>}
            </div>
            <span className="grid size-11 shrink-0 place-items-center border border-[#ded4ca] transition-colors group-hover/image:border-[#242424] group-hover/image:bg-[#242424] group-hover/image:text-white"><Arrow /></span>
          </div>
        </a>
      </article>
    </Reveal>
  );
}

export function FeaturedProjects() {
  return (
    <section id="featured-projects" className="border-t border-[#ded4ca] bg-[#f8f4ef] py-16 lg:py-24" aria-labelledby="featured-heading">
      <div className={wrap}>
        <div className="mb-8 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end lg:mb-11">
          <div>
            <Mark>Featured Projects</Mark>
            <h2 id="featured-heading" style={serif} className={`mt-3 ${sectionTitle}`}>Selected Works</h2>
            <p className="mt-4 max-w-lg leading-7 text-[#574e47]">{subtitle}</p>
          </div>
          <a className={`${button} shrink-0`} href={root}>View All Projects <Arrow /></a>
        </div>
        <div className="grid gap-x-8 gap-y-9 md:grid-cols-2">
          {projects.slice(0, 2).map(project => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </div>
    </section>
  );
}

export function ArchitectProfile() {
  const expertise = ["Architectural Planning", "Interior Design", "3D Visualisation", "Working Drawings", "Design and Execution", "Project Coordination", "Design Consultancy"];
  return (
    <section id="architect" className="border-t border-[#ded4ca] bg-white py-16 lg:py-24" aria-labelledby="architect-heading">
      <Reveal className={`${wrap} grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-20`}>
        <div>
          <Mark>Meet the Architect</Mark>
          <h2 id="architect-heading" style={serif} className={`mt-4 ${sectionTitle}`}>B.N.S. Navyakanth</h2>
          <p className="mt-5 text-lg font-bold">Founder | Architect &amp; Interior Designer</p>
          <p className="mt-2 text-[#574e47]">StudioDesk</p>
          <p className="mt-6 flex max-w-xs items-center gap-3 border-t border-[#e8754f] pt-4 text-caption font-bold"><span style={serif} className="shrink-0 text-4xl leading-none text-[#974029]">5+</span> years of professional experience</p>
        </div>
        <div>
          <p className="max-w-prose text-copy text-[#524c47]">Founded by <strong>Architect Navyakanth</strong>, StudioDesk brings architecture, engineering, construction and interiors together. We start by understanding how you’ll use the space, then coordinate the design and the work on site against the scope and budget you agree to.</p>
          <div className="mt-8 grid gap-6 border-t border-[#ded4ca] pt-6 sm:grid-cols-[.8fr_1.2fr]">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[.1em] text-[#974029]">Education</h3>
              <p className="mt-2 text-sm font-bold leading-6">Bachelor of Architecture</p>
              <p className="text-sm leading-6 text-[#574e47]">Vaishnavi School of Planning and Architecture</p>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[.1em] text-[#974029]">Expertise</h3>
              <ul className="mt-2 flex flex-wrap gap-2">{expertise.map(item => <li key={item} className="border border-[#ded4ca] px-2.5 py-1.5 text-sm">{item}</li>)}</ul>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function FilterButtons({ options, selected, onChange, label }: {
  options: string[]; selected: string; onChange: (value: string) => void; label: string;
}) {
  return <div role="group" aria-label={label} className="flex flex-wrap gap-2">
    {options.map(option => <button type="button" key={option} aria-pressed={selected === option} onClick={() => onChange(option)}
      className={`${focus} min-h-11 border px-3.5 py-2 text-sm font-bold transition-colors ${selected === option ? "border-[#e8754f] bg-[#e8754f] text-[#242424]" : "border-[#cfc2b6] bg-transparent hover:border-[#242424]"}`}>{option}</button>)}
  </div>;
}

function ProjectIndex() {
  const [filter, setFilter] = useState("All Projects");
  const filtered = projects.filter(project => filter === "All Projects" || category(project) === filter);
  return (
    <div className={`${wrap} pb-16 pt-12 lg:pb-24 lg:pt-19`}>
      <Reveal className="grid gap-5 border-b border-[#ded4ca] pb-9 md:grid-cols-[1.35fr_.65fr] md:items-end lg:pb-12">
        <div>
          <Mark>StudioDesk / Portfolio</Mark>
          <h1 style={serif} className={`mt-4 ${large}`}>Selected Works</h1>
        </div>
        <p className="max-w-md text-base leading-7 text-[#574e47] md:pb-1 lg:text-lg">{subtitle}</p>
      </Reveal>
      <div className="flex flex-wrap items-center justify-between gap-3 py-5 lg:py-7">
        <FilterButtons label="Filter projects" options={categories} selected={filter} onChange={setFilter} />
        <p aria-live="polite" className="text-sm font-bold tabular-nums text-[#574e47]">{filtered.length} {filtered.length === 1 ? "project" : "projects"}</p>
      </div>
      <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:gap-y-14">
        {filtered.map((project, index) => <ProjectCard key={project.slug} project={project} eager={index < 2} />)}
      </div>
    </div>
  );
}

type OpenImage = (images: ProjectImage[], index: number) => void;
type ViewerState = { images: ProjectImage[]; index: number };

function ImageViewer({ state, onClose, onStep }: { state: ViewerState; onClose: () => void; onStep: (delta: number) => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const image = state.images[state.index];
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, []);
  const control = `${lightFocus} grid size-11 shrink-0 place-items-center border border-[#82786e] text-white hover:border-white hover:bg-white/10`;
  return (
    <dialog ref={dialogRef} aria-labelledby="viewer-title" onCancel={event => { event.preventDefault(); onClose(); }}
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          onStep(event.key === "ArrowLeft" ? -1 : 1);
        }
      }} className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-[#171717] text-white">
      <div className="flex h-full min-h-0 flex-col gap-3 p-4 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 id="viewer-title" className="text-sm font-bold uppercase tracking-[.13em]">Project Gallery</h2>
          <button type="button" ref={closeRef} className={control} aria-label="Close gallery" onClick={onClose}><Arrow direction="close" /></button>
        </div>
        <div className="flex min-h-0 flex-1 items-stretch justify-center touch-pan-y"
          onTouchStart={event => { swipe.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
          onTouchCancel={() => { swipe.current = null; }}
          onTouchEnd={event => {
            if (!swipe.current) return;
            const dx = event.changedTouches[0].clientX - swipe.current.x;
            const dy = event.changedTouches[0].clientY - swipe.current.y;
            swipe.current = null;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) onStep(dx > 0 ? -1 : 1);
          }}>
          <WorkImage key={image.src} src={image.src} alt={image.alt} full eager className="min-h-0 w-full [&>img]:absolute [&>img]:inset-0 !bg-[#171717] [&>span]:text-white" />
        </div>
        <div className="flex items-center justify-between gap-3">
          <button type="button" className={control} aria-label="Previous image" disabled={state.images.length < 2} onClick={() => onStep(-1)}><Arrow direction="left" /></button>
          <div aria-live="polite" className="min-w-0 text-center text-sm leading-5">
            <p className="font-bold">{image.caption} · {imageType(image)}</p>
            <p className="mt-1 tabular-nums text-[#e7dcd2]">{state.index + 1} / {state.images.length}</p>
          </div>
          <button type="button" className={control} aria-label="Next image" disabled={state.images.length < 2} onClick={() => onStep(1)}><Arrow direction="right" /></button>
        </div>
      </div>
    </dialog>
  );
}

function MediaTile({ image, label, onClick }: { image: ProjectImage; label?: string; onClick: () => void }) {
  return (
    <button type="button" className={`${focus} group/image block w-full min-w-0 text-left`} onClick={onClick} aria-label={`View ${image.caption}, ${imageType(image)}`}>
      <div className="relative">
        <WorkImage src={image.src} alt={image.alt} className="aspect-[4/3]" />
        <span aria-hidden="true" className="absolute bottom-2 right-2 grid size-8 place-items-center bg-[#242424] text-white"><Arrow direction="zoom" /></span>
      </div>
      <span className="block py-2 text-sm font-medium text-[#574e47]">{label ?? `${image.caption} · ${imageType(image)}`}</span>
    </button>
  );
}

function Reality({ project, open }: { project: Project; open: OpenImage }) {
  const [selection, setSelection] = useState("");
  const pairs = project.images.flatMap((image, index) => {
    if (image.type !== "Render" || project.images[index + 1]?.type !== "Site photo") return [];
    const photos: ProjectImage[] = [];
    for (let next = index + 1; project.images[next]?.type === "Site photo"; next++) photos.push(project.images[next]);
    return [{ name: project.slug === "elite" ? "House exterior" : image.caption, render: image, photos }];
  });
  if (!pairs.length) return null;
  const pair = pairs.find(item => item.name === selection) ?? pairs[0];
  return (
    <section className="border-y border-[#ded4ca] bg-[#efe7de] py-12 lg:py-17" aria-labelledby="reality-heading">
      <Reveal className={wrap}>
        <Mark>Design &amp; Site</Mark>
        <h2 id="reality-heading" style={serif} className={`mt-3 ${sectionTitle}`}>From Design to Reality</h2>
        <p className="mt-4 max-w-2xl leading-7 text-[#574e47]">Original design views alongside photographs taken during construction. The site images document progress, not completed work.</p>
        {pairs.length > 1 && <div className="mt-5"><FilterButtons options={pairs.map(item => item.name)} selected={pair.name} onChange={setSelection} label="Choose a room to compare" /></div>}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-6">
          {[pair.render, pair.photos[0]].map(image => <MediaTile key={image.src} image={image} label={imageType(image)} onClick={() => open(project.images, project.images.indexOf(image))} />)}
        </div>
        {pair.photos.length > 1 && <button type="button" className={`${link} mt-1`} onClick={() => open(project.images, project.images.indexOf(pair.photos[1]))}>View another site photo <Arrow /></button>}
      </Reveal>
    </section>
  );
}

function ProjectGallery({ project, open }: { project: Project; open: OpenImage }) {
  const filterTypes = [{ label: "All", type: "" }, { label: "Renders", type: "Render" }, { label: "Site photos", type: "Site photo" }, { label: "Plans", type: "Plan" }].filter(item => !item.type || project.images.some(image => image.type === item.type));
  const [filter, setFilter] = useState("All");
  const type = filterTypes.find(item => item.label === filter)?.type;
  const filtered = project.images.filter(image => !type || type === image.type);
  return (
    <section className={`${wrap} py-15 lg:py-20`} aria-labelledby="gallery-heading">
      <Mark>Project Archive</Mark>
      <h2 id="gallery-heading" style={serif} className={`mt-3 ${sectionTitle}`}>Project Gallery</h2>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-[#ded4ca] py-4">
        <FilterButtons options={filterTypes.map(item => item.label)} selected={filter} onChange={setFilter} label="Filter gallery images" />
        <p className="text-sm font-bold tabular-nums text-[#574e47]" aria-live="polite">{type ? `${filtered.length} of ${project.images.length}` : project.images.length} images</p>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-x-5 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-7">
        {filtered.map((image, index) => <MediaTile key={image.src} image={image} onClick={() => open(filtered, index)} />)}
      </div>
    </section>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  const [viewer, setViewer] = useState<ViewerState | null>(null);
  const open: OpenImage = (images, index) => setViewer({ images, index });
  const index = projects.indexOf(project);
  const adjacent = [
    { title: "Previous Project", project: projects[(index + projects.length - 1) % projects.length], direction: "left" as const },
    { title: "Next Project", project: projects[(index + 1) % projects.length], direction: "right" as const },
  ];
  const coverIndex = project.images.findIndex(image => image.src === project.cover);
  const cover = project.images[coverIndex];
  const details = detailParts(project);
  const scope = details.pop();
  const facts = details.map(value => [/\b(?:sq ft|acres)$/.test(value) ? "Area" : /^\d{4}$/.test(value) ? "Year" : /\bplots$/.test(value) ? "Development" : "Location", value]);
  return (
    <article>
      <div className={`${wrap} pt-7 lg:pt-10`}>
        <a href={root} className={link}><Arrow direction="left" />Back to Portfolio</a>
        <Reveal className="pb-6 pt-4 lg:pb-9 lg:pt-6">
          <Mark>{numberFor(project)} / {category(project)}</Mark>
          <h1 style={serif} className={`mt-4 ${large}`}>{project.title}</h1>
          <p className="mt-4 text-sm font-bold text-[#574e47]">{[...details, scope].filter(Boolean).join(" · ")}</p>
        </Reveal>
        <button type="button" className={`${focus} group/image relative block w-full`} onClick={() => open(project.images, coverIndex)} aria-label={`View cover image for ${project.title}`}>
          <WorkImage src={project.cover} alt={cover.alt} full eager className="aspect-[16/10] sm:aspect-video" />
          <span aria-hidden="true" className="absolute bottom-3 right-3 grid size-11 place-items-center bg-[#242424] text-white"><Arrow direction="zoom" /></span>
        </button>
      </div>
      <Reveal className={`${wrap} grid gap-8 py-12 md:grid-cols-[1.25fr_.75fr] lg:gap-20 lg:py-18`}>
        <section aria-labelledby="concept-heading">
          <Mark>Project Overview</Mark>
          <h2 id="concept-heading" style={serif} className={`mt-3 ${sectionTitle}`}>Design Concept</h2>
          <p className="mt-4 max-w-2xl text-copy text-[#574e47]">{project.description}</p>
        </section>
        <section aria-labelledby="information-heading">
          <h2 id="information-heading" className="pb-3 text-sm font-bold uppercase tracking-[.13em] text-[#974029]">Project Information</h2>
          <dl className="text-sm">
            {[["Category", category(project)], ...facts, ["Scope of Work", scope]].map(([label, value]) => <div key={label} className="grid grid-cols-[.85fr_1.15fr] gap-3 border-t border-[#ded4ca] py-2.5"><dt className="font-bold">{label}</dt><dd className="text-[#574e47]">{value}</dd></div>)}
          </dl>
        </section>
      </Reveal>
      {hasSite(project) && <Reality project={project} open={open} />}
      <ProjectGallery project={project} open={open} />
      <nav className={`${wrap} mb-12 grid grid-cols-2 gap-4 lg:mb-18`} aria-label="Adjacent projects">
        {adjacent.map(item => <a key={item.title} href={pathFor(item.project)} className={`${focus} flex min-h-20 items-start gap-2 border-t border-[#ded4ca] pt-4 hover:text-[#974029] sm:gap-4 ${item.direction === "right" ? "flex-row-reverse text-right" : ""}`}>
          <Arrow direction={item.direction} />
          <span><span className="block text-sm font-bold">{item.title}</span><span style={serif} className="mt-1 block text-lg leading-tight sm:text-2xl">{item.project.title}</span></span>
        </a>)}
      </nav>
      <section className="bg-[#242424] py-13 text-white lg:py-19" aria-labelledby="portfolio-cta">
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-6`}>
          <div>
            <h2 id="portfolio-cta" style={serif} className={sectionTitle}>Have a space in mind?</h2>
            <p className="mt-4 max-w-xl leading-7 text-[#ede2d9]">Let's discuss your requirements and create a space that reflects your lifestyle, purpose and vision.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="/#contact" className={`${lightFocus} inline-flex min-h-11 items-center gap-3 bg-[#e8754f] px-4 py-3 text-sm font-bold text-[#242424] hover:bg-[#f29a7f]`}>Discuss Your Project <Arrow /></a>
            <a href="https://wa.me/918074549485" target="_blank" rel="noopener noreferrer" className={`${lightFocus} inline-flex min-h-11 items-center gap-3 border border-white px-4 py-3 text-sm font-bold hover:bg-white hover:text-[#242424]`}>Connect on WhatsApp <Arrow /></a>
          </div>
        </div>
      </section>
      {viewer && <ImageViewer state={viewer} onClose={() => setViewer(null)} onStep={delta => setViewer(current => current && ({ ...current, index: (current.index + delta + current.images.length) % current.images.length }))} />}
    </article>
  );
}

export default function Portfolio({ route }: { route: Route }) {
  if (route.project) return <ProjectDetails project={route.project} />;
  if (route.missing) return <div className={`${wrap} py-20`}><h1 style={serif} className={sectionTitle}>Project not found</h1><a href={root} className={`${link} mt-4`}><Arrow direction="left" />Back to Portfolio</a></div>;
  return <ProjectIndex />;
}
