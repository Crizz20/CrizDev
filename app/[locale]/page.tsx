// avoid-ai-design-ignore-file: SD2, SD8, SD4, SD6, K13, L10, K3
"use client";

import emailjs from "@emailjs/browser";
import { useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";

// Certificados actuales. Para agregar uno nuevo: sube la imagen a public/images/,
// añade una entrada aquí y su clave con title/provider/duration en
// messages/{es,en}.json dentro de "Certificates".
const certificates = [
  { id: "mongo", src: "/images/Mongo.jpg", alt: "MongoDB Certificate" },
  { id: "coursera", src: "/images/cursera.jpg", alt: "Crehana - tecMD Certificate" },
  { id: "platzi", src: "/images/platzi.jpg", alt: "Platzi Certificate" },
  {
    id: "cloudAssociate",
    src: "/images/cloud-associate.jpg",
    alt: "Cloud Computing Certified Associate (CCCA) Certificate",
  },
  {
    id: "cloudProfessional",
    src: "/images/cloud-professional.jpg",
    alt: "Cloud Computing Professional (CCCP) Certificate",
  },
  {
    id: "cloudSpecialist",
    src: "/images/cloud-specialist.jpg",
    alt: "Cloud Computing Certified Specialist (CCCS) Certificate",
  },
] as const satisfies ReadonlyArray<{
  id:
    | "mongo"
    | "coursera"
    | "platzi"
    | "cloudAssociate"
    | "cloudProfessional"
    | "cloudSpecialist";
  src: string;
  alt: string;
}>;

const toolCategories = [
  {
    id: "development",
    tools: ["java", "spring", "node", "python", "typescript", "javascript"],
  },
  { id: "frontend", tools: ["next", "angular", "react", "tailwind", "shopify", "wordpress"] },
  { id: "databases", tools: ["postgresql", "mysql", "mongodb"] },
  {
    id: "infrastructure",
    tools: ["docker", "aws", "linux", "cloudflare", "vercel", "git", "playwright"],
  },
] as const;

const projects = [
  {
    id: "project1",
    src: "/images/tutormatch.jpg",
    link: "https://tutor-match.vercel.app/",
    cta: "liveDemo",
  },
  {
    id: "project2",
    src: "/images/proyec2.jpg",
    link: "https://proyecto-ecommers.vercel.app/",
    cta: "visitProject",
  },
  {
    id: "project4",
    link: "https://github.com/Crizz20/Api_springboot",
    cta: "viewRepository",
  },
] as const;

function ExternalLink() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.57 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.36 9.36 0 0 1 2.5-.34c.85 0 1.71.12 2.5.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function Expand() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
  );
}

function RestEndpoints() {
  const routes = [
    { method: "GET", path: "/api/v1/empresas", tone: "text-emerald-300 bg-emerald-500/15" },
    { method: "GET", path: "/api/v1/empresas/{id}", tone: "text-emerald-300 bg-emerald-500/15" },
    { method: "POST", path: "/api/v1/empresas", tone: "text-sky-300 bg-sky-500/15" },
    { method: "PUT", path: "/api/v1/empresas/{id}", tone: "text-amber-300 bg-amber-500/15" },
    { method: "DELETE", path: "/api/v1/empresas/{id}", tone: "text-rose-300 bg-rose-500/15" },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-between bg-zinc-900/60 p-5">
      <ul className="space-y-2 font-mono text-[11px] sm:text-xs">
        {routes.map((route) => (
          <li key={`${route.method}${route.path}`} className="flex items-center gap-2">
            <span className={`w-16 shrink-0 rounded px-1.5 py-0.5 text-center text-[10px] font-semibold ${route.tone}`}>
              {route.method}
            </span>
            <span className="truncate text-zinc-300">{route.path}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2 pt-3">
        {["Docker", "MySQL"].map((tag) => (
          <span key={tag} className="rounded-md border border-zinc-800 bg-zinc-950/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function MapPin() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10z" />
      <circle cx="12" cy="11" r="2.5" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.38 7.86 10.89.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.73.08-.72.08-.72 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.76.41-1.27.74-1.56-2.56-.29-5.26-1.28-5.26-5.72 0-1.26.45-2.29 1.2-3.1-.12-.29-.52-1.45.11-3.02 0 0 .98-.31 3.2 1.18.93-.26 1.93-.39 2.92-.39.99 0 1.99.13 2.92.39 2.22-1.49 3.2-1.18 3.2-1.18.63 1.57.23 2.73.11 3.02.75.81 1.2 1.84 1.2 3.1 0 4.45-2.7 5.42-5.27 5.71.42.36.8 1.08.8 2.18 0 1.57-.01 2.84-.01 3.23 0 .31.21.68.8.56C20.21 21.38 24 17.08 24 12 24 5.73 18.27.5 12 .5z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5C4.98 4.88 3.86 6 2.48 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM0 8h5v16H0zM7.5 8H12v2.2c.6-1.1 2.1-2.2 4.6-2.2C22 8 24 10 24 14.6V24h-5v-8.4c0-2-.1-4.6-2.8-4.6-2.8 0-3.2 2.2-3.2 4.4V24H7.5V8z" />
    </svg>
  );
}

const GITHUB_URL = "https://github.com/Crizz20";
const LINKEDIN_URL =
  "https://www.linkedin.com/in/christian-david-espinel-moreno-19727b395/";

export default function HomePage() {
  const t = useTranslations("Home");
  const tContact = useTranslations("Contact");
  const tAbout = useTranslations("About");
  const tTools = useTranslations("Tools");
  const tCert = useTranslations("Certificates");
  const tProj = useTranslations("Projects");
  const tSections = useTranslations("SectionLabels");
  const tCommon = useTranslations("Common");
  const tFooter = useTranslations("Footer");

  const [modalData, setModalData] = useState<null | {
    src: string;
    alt: string;
    id: string;
    namespace: "Certificates" | "Projects";
  }>(null);
  const [imgError, setImgError] = useState<Record<string, boolean>>({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    linkedin: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState<"" | "success" | "error">("");
  const [isSending, setIsSending] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSending(true);
    setStatus("");
    setStatusType("");

    emailjs
      .send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: formData.name,
          email: formData.email,
          linkedin: formData.linkedin.trim() || "No proporcionado",
          message: formData.message,
          time: new Date().toLocaleString(),
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      )
      .then(() => {
        setStatus(tContact("successMessage"));
        setStatusType("success");
        setFormData({ name: "", email: "", linkedin: "", message: "" });
        setIsSending(false);

        setTimeout(() => {
          setStatus("");
          setStatusType("");
        }, 5000);
      })
      .catch(() => {
        setStatus(tContact("errorMessage"));
        setStatusType("error");
        setIsSending(false);

        setTimeout(() => {
          setStatus("");
          setStatusType("");
        }, 5000);
      });
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-zinc-950 text-zinc-100">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid" aria-hidden />

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <section
          id="top"
          className="grid scroll-mt-24 items-center gap-14 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-20"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {t("availability")}
            </span>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl">
              {t("name")}
            </h1>
            <p className="mt-4 text-lg font-medium text-emerald-400/90 sm:text-xl">
              {t("subtitle")}
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400">
              {t("summary")}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
              >
                {t("ctaPrimary")}
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/60 px-5 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                {t("ctaSecondary")}
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-2">
              <div className="relative aspect-square overflow-hidden rounded-lg">
                <Image
                  src="/images/mi-foto.jpg"
                  alt={t("photoAlt")}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-lg border border-zinc-800/80 bg-zinc-900 px-4 py-2 sm:left-auto sm:right-4 sm:translate-x-0">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="whitespace-nowrap font-mono text-xs text-zinc-300">
                {t("focusStack")}
              </span>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="scroll-mt-24 border-t border-zinc-800/60 py-16"
        >
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                {tSections("about")}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
                {tAbout("title")}
              </h2>
            </div>
            <div className="rounded-lg border border-zinc-800/80 bg-zinc-900/50 p-6 sm:p-8">
              <p className="text-base leading-relaxed text-zinc-300">
                {tAbout("p1")}
              </p>
            </div>
          </div>
        </section>

        <section
          id="stack"
          className="scroll-mt-24 border-t border-zinc-800/60 py-16"
        >
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              {tSections("stack")}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              {tTools("title")}
            </h2>
            <p className="mt-3 text-zinc-400">{tTools("subtitle")}</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {toolCategories.map((category) => (
              <div
                key={category.id}
                className="rounded-lg border border-zinc-800/80 bg-zinc-900/50 p-6 transition-colors hover:border-emerald-500/40"
              >
                <div className="mb-4 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <h3 className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                    {tTools(`categories.${category.id}.title`)}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.tools.map((tool) => (
                    <span
                      key={tool}
                      title={tTools(
                        `categories.${category.id}.tools.${tool}.description`
                      )}
                      className="cursor-default rounded-full border border-zinc-800 bg-zinc-950/60 px-3 py-1 font-mono text-xs text-zinc-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
                    >
                      {tTools(`categories.${category.id}.tools.${tool}.name`)}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="projects"
          className="scroll-mt-24 border-t border-zinc-800/60 py-16"
        >
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              {tSections("projects")}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              {tProj("title")}
            </h2>
            <p className="mt-3 text-zinc-400">{tProj("subtitle")}</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => {
              const title = tProj(`${project.id}.title`);
              const src = "src" in project ? project.src : undefined;
              const link = "link" in project ? project.link : undefined;
              const cta = "cta" in project ? project.cta : "visitProject";
              const isRepo = cta === "viewRepository";
              const stack = tProj.raw(`${project.id}.stack`) as string[];

              const openPreview = () =>
                src &&
                setModalData({
                  src,
                  alt: title,
                  id: project.id,
                  namespace: "Projects",
                });

              return (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/50 transition-colors hover:border-emerald-500/40"
                >
                  <div className="relative aspect-video overflow-hidden">
                    {src && !imgError[project.id] ? (
                      <button
                        type="button"
                        onClick={openPreview}
                        aria-label={title}
                        className="group/thumb absolute inset-0 h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-500"
                      >
                        <Image
                          src={src}
                          alt={title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          onError={() =>
                            setImgError((prev) => ({
                              ...prev,
                              [project.id]: true,
                            }))
                          }
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-zinc-950/0 opacity-0 transition-all duration-300 group-hover/thumb:bg-zinc-950/40 group-hover/thumb:opacity-100">
                          <span className="flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/90 px-4 py-2 font-mono text-xs text-emerald-300">
                            <Expand />
                            {tProj("viewPreview")}
                          </span>
                        </span>
                      </button>
                    ) : project.id === "project4" ? (
                      <RestEndpoints />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-zinc-900/60 font-mono text-xs text-zinc-500">
                        {tProj("imageUnavailable")}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <h3 className="text-lg font-semibold text-zinc-100">
                      {title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {tProj(`${project.id}.description`)}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-zinc-800 bg-zinc-950/60 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto flex flex-wrap gap-2 pt-2">
                      {src && (
                        <button
                          type="button"
                          onClick={openPreview}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950/60 px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                        >
                          <Expand />
                          {tProj("viewPreview")}
                        </button>
                      )}
                      {link && (
                        <a
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 font-mono text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                        >
                          {tProj(cta)}
                          {isRepo ? <GitHubIcon /> : <ExternalLink />}
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="mt-14 border-t border-zinc-800/60 pt-10">
            <div className="mb-6 max-w-2xl">
              <h3 className="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
                {tProj("clientWork.title")}
              </h3>
              <p className="mt-2 text-zinc-400">
                {tProj("clientWork.subtitle")}
              </p>
            </div>

            {(() => {
              const id = "clientWork.nuo";
              const title = tProj(`${id}.title`);
              const src = "/images/Nuo.jpg";
              const link = "https://nuoskinlab.com/";
              const stack = tProj.raw(`${id}.stack`) as string[];
              const openPreview = () =>
                setModalData({
                  src,
                  alt: title,
                  id,
                  namespace: "Projects",
                });

              return (
                <article className="group flex flex-col overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/50 transition-colors hover:border-emerald-500/40 md:flex-row">
                  <div className="relative aspect-video w-full shrink-0 overflow-hidden md:aspect-auto md:w-[46%] lg:w-2/5">
                    {!imgError[id] ? (
                      <button
                        type="button"
                        onClick={openPreview}
                        aria-label={title}
                        className="group/thumb absolute inset-0 h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-500"
                      >
                        <Image
                          src={src}
                          alt={title}
                          fill
                          sizes="(max-width: 768px) 100vw, 40vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          onError={() =>
                            setImgError((prev) => ({ ...prev, [id]: true }))
                          }
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-zinc-950/0 opacity-0 transition-all duration-300 group-hover/thumb:bg-zinc-950/40 group-hover/thumb:opacity-100">
                          <span className="flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/90 px-4 py-2 font-mono text-xs text-emerald-300">
                            <Expand />
                            {tProj("viewPreview")}
                          </span>
                        </span>
                      </button>
                    ) : (
                      <div className="flex h-full min-h-48 w-full items-center justify-center bg-zinc-900/60 font-mono text-xs text-zinc-500">
                        {tProj("imageUnavailable")}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col gap-3 p-6 md:p-7">
                    <h4 className="text-lg font-semibold text-zinc-100 sm:text-xl">
                      {title}
                    </h4>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {tProj(`${id}.description`)}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-zinc-800 bg-zinc-950/60 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto flex flex-wrap gap-2 pt-3">
                      <button
                        type="button"
                        onClick={openPreview}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950/60 px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                      >
                        <Expand />
                        {tProj("viewPreview")}
                      </button>
                      <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 font-mono text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                      >
                        {tProj("clientWork.liveStore")}
                        <ExternalLink />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })()}
          </div>
        </section>

        <section
          id="certificates"
          className="scroll-mt-24 border-t border-zinc-800/60 py-16"
        >
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              {tSections("certificates")}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              {tCert("title")}
            </h2>
            <p className="mt-3 text-zinc-400">{tCert("subtitle")}</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() =>
                  setModalData({
                    src: cert.src,
                    alt: cert.alt,
                    id: cert.id,
                    namespace: "Certificates",
                  })
                }
                aria-label={tCert(`${cert.id}.title`)}
                className="group overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/50 text-left transition-colors hover:border-emerald-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-zinc-950">
                  <Image
                    src={cert.src}
                    alt={cert.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-zinc-950/0 opacity-0 transition-all duration-300 group-hover:bg-zinc-950/40 group-hover:opacity-100">
                    <span className="rounded-full border border-zinc-700 bg-zinc-900/90 p-2 text-emerald-300">
                      <Expand />
                    </span>
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-sm font-semibold text-zinc-100">
                    {tCert(`${cert.id}.title`)}
                  </h3>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="text-xs text-emerald-400">
                      {tCert(`${cert.id}.provider`)}
                    </span>
                    <span className="font-mono text-xs text-zinc-400">
                      {tCert(`${cert.id}.duration`)}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-24 border-t border-zinc-800/60 py-16"
        >
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              {tSections("contact")}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              {tContact("sectionTitle")}
            </h2>
            <p className="mt-3 text-zinc-400">{tContact("sectionSubtitle")}</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="mb-5 font-mono text-xs uppercase tracking-widest text-emerald-400">
                {tContact("infoHeading")}
              </h3>
              <ul className="space-y-5">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 text-emerald-400">
                    <MapPin />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                      {tContact("locationLabel")}
                    </p>
                    <p className="text-sm text-zinc-200">
                      {tContact("locationValue")}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="relative mt-1.5 flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                      {tContact("availabilityLabel")}
                    </p>
                    <p className="text-sm text-zinc-200">
                      {tContact("availabilityValue")}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <GithubIcon />
                  {tContact("githubLabel")}
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <LinkedinIcon />
                  {tContact("linkedinLabel")}
                </a>
              </div>
            </div>

            <div className="rounded-lg border border-zinc-800/80 bg-zinc-900/50 p-6 sm:p-8">
              <h3 className="mb-5 font-mono text-xs uppercase tracking-widest text-emerald-400">
                {tContact("formHeading")}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-zinc-400"
                  >
                    {tContact("nameLabel")}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950/60 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-emerald-500/60 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-zinc-400"
                  >
                    {tContact("emailLabel")}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950/60 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-emerald-500/60 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="linkedin"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-zinc-400"
                  >
                    {tContact("linkedinFieldLabel")}
                  </label>
                  <input
                    type="url"
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                    required={false}
                    placeholder={tContact("linkedinPlaceholder")}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950/60 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-emerald-500/60 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-zinc-400"
                  >
                    {tContact("messageLabel")}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950/60 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-emerald-500/60 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 ${
                    isSending ? "cursor-not-allowed opacity-60" : ""
                  }`}
                >
                  {isSending ? tContact("sending") : tContact("submitButton")}
                </button>

                {status && (
                  <p
                    className={`text-center text-sm ${
                      statusType === "error"
                        ? "text-red-400"
                        : "text-emerald-400"
                    }`}
                    role="status"
                  >
                    {status}
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>

        <footer className="border-t border-zinc-800/60 py-8">
          <div className="flex flex-col items-center justify-between gap-2 text-center font-mono text-[11px] text-zinc-500 sm:flex-row sm:text-left">
            <p>{tFooter("built")}</p>
            <p>
              © {new Date().getFullYear()} {t("name")}. {tFooter("rights")}
            </p>
          </div>
        </footer>
      </div>

      {modalData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm"
            onClick={() => setModalData(null)}
            aria-label={tCommon("close")}
          />

          <div className="relative z-10 w-full max-w-3xl">
            <button
              type="button"
              onClick={() => setModalData(null)}
              aria-label={tCommon("close")}
              className="absolute -right-2 -top-12 flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 sm:-right-3"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900 p-4 shadow-2xl shadow-black/50">
              <div className="relative h-[60vh] w-full overflow-hidden rounded-xl bg-zinc-950">
                <Image
                  src={modalData.src}
                  alt={modalData.alt}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 768px"
                />
              </div>
              <div className="mt-4">
                {modalData.namespace === "Certificates" ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold text-zinc-100">
                        {tCert(`${modalData.id}.title`)}
                      </h3>
                      <span className="font-mono text-xs text-zinc-400">
                        {tCert(`${modalData.id}.duration`)}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-emerald-400">
                      {tCert(`${modalData.id}.provider`)}
                    </p>
                  </>
                ) : (
                  <>
                    <h3 className="text-lg font-semibold text-zinc-100">
                      {tProj(`${modalData.id}.title`)}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400">
                      {tProj(`${modalData.id}.description`)}
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
