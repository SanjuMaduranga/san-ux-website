
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  Download,
  Monitor,
  ShieldCheck,
  Image as ImageIcon,
} from "lucide-react";

import ApplicationPreview from "./ApplicationPreview";

export default function ApplicationDetails({ application }) {
  const availability = application.availability || {};
  const screenshots = application.preview?.images || [];

  return (
    <main className="min-h-screen bg-[#090b12] pb-24 pt-32 text-white">
      <section className="mx-auto max-w-6xl px-5 sm:px-8">

        {/* BACK LINK */}
        <Link
          to="/applications"
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
        >
          <ArrowLeft size={16} />
          All applications
        </Link>

        {/* HERO SECTION */}
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">

          <div>
            <span className="inline-flex rounded-full border border-blue-400/20 bg-blue-400/[0.08] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blue-200">
              SAN UX application
            </span>

            <h1 className="mt-6 text-5xl font-bold tracking-tight sm:text-6xl">
              {application.name}
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
              {application.description}
            </p>

            {/* PLATFORM AND TECHNOLOGY TAGS */}
            <div className="mt-7 flex flex-wrap gap-2">
              {(application.platform || []).map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300"
                >
                  {item}
                </span>
              ))}

              {(application.technologies || []).map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* DOWNLOAD AND SOURCE CODE */}
            <div className="mt-9 flex flex-wrap gap-3">

              {availability.download ? (
                <a
                  href={availability.download}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-blue-100"
                >
                  <Download size={17} />
                  Download application
                </a>
              ) : (
                <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm text-slate-400">
                  <Download size={17} />
                  Download coming soon
                </span>
              )}

              {availability.sourceCode ? (
                <a
                  href={availability.sourceCode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm text-slate-300 transition hover:bg-white/5"
                >
                  <Code2 size={17} />
                  Source code
                </a>
              ) : (
                <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm text-slate-400">
                  <Code2 size={17} />
                  Source code coming soon
                </span>
              )}

            </div>

            <p className="mt-4 text-xs text-slate-500">
              {application.status}
              {application.license && ` · ${application.license}`}
            </p>
          </div>

          {/* MAIN APPLICATION PREVIEW */}
          <ApplicationPreview application={application} />

        </div>

        {/* APPLICATION DETAILS */}
        <div className="mt-20 grid gap-10 lg:grid-cols-[1fr_340px]">

          <div>
            <h2 className="text-2xl font-bold">
              About the application
            </h2>

            <p className="mt-4 max-w-2xl leading-8 text-slate-400">
              {application.about}
            </p>

            {/* FEATURES */}
            <h2 className="mt-10 text-2xl font-bold">
              Project features
            </h2>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {(application.features || []).map((feature) => (
                <div
                  key={feature}
                  className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-blue-300"
                  />

                  <span className="text-sm leading-6 text-slate-300">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* APPLICATION INFORMATION SIDEBAR */}
          <aside className="h-fit rounded-3xl border border-white/10 bg-white/[0.035] p-6">

            <h3 className="text-lg font-semibold">
              Application information
            </h3>

            <div className="mt-5 flex gap-3">
              <Monitor className="shrink-0 text-blue-300" />
              <div>
                <p className="text-sm font-medium">Platforms</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {(application.platform || []).join(" / ") || "Not specified"}
                </p>
              </div>
            </div>

            <div className="mt-5 flex gap-3">
              <Code2 className="shrink-0 text-blue-300" />
              <div>
                <p className="text-sm font-medium">Technology</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {(application.technologies || []).join(" / ") || "Not specified"}
                </p>
              </div>
            </div>

            <div className="mt-5 flex gap-3">
              <ShieldCheck className="shrink-0 text-blue-300" />
              <div>
                <p className="text-sm font-medium">
                  License / Distribution
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {application.license || "Not specified"}
                </p>
              </div>
            </div>

            {availability.version && (
              <div className="mt-5 flex gap-3">
                <CheckCircle2 className="shrink-0 text-blue-300" />
                <div>
                  <p className="text-sm font-medium">Version</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {availability.version}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-sm leading-6 text-slate-400">
                Interested in this application?
              </p>

              <Link
                to="/contact"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition hover:text-blue-200"
              >
                Contact SAN UX
                <ArrowRight size={15} />
              </Link>
            </div>

          </aside>
        </div>

        {/* SCREENSHOT GALLERY */}
        {screenshots.length > 0 && (
          <section className="mt-24">

            <div className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                  Application preview
                </span>

                <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                  Explore the interface
                </h2>

                <p className="mt-3 max-w-2xl leading-7 text-slate-400">
                  Take a closer look at the features and interface of{" "}
                  {application.name}.
                </p>
              </div>

              <span className="text-sm text-slate-500">
                {screenshots.length} screenshots
              </span>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">

              {screenshots.map((screenshot, index) => (
                <div
                  key={screenshot.src || index}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-blue-400/30"
                >
                  {/* SCREENSHOT */}
                  <div className="relative aspect-video overflow-hidden bg-[#111522]">
                    <img
                      src={screenshot.src}
                      alt={
                        screenshot.alt ||
                        `${application.name} screenshot ${index + 1}`
                      }
                      loading="lazy"
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.03]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition group-hover:opacity-100" />
                  </div>

                  {/* SCREENSHOT TITLE */}
                  <div className="flex items-center gap-3 p-5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/10">
                      <ImageIcon size={17} className="text-blue-300" />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        {screenshot.title || `Screenshot ${index + 1}`}
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        {application.name} interface
                      </p>
                    </div>
                  </div>
                </div>
              ))}

            </div>
          </section>
        )}

        {/* CONTACT CTA */}
        <div className="mt-20 rounded-3xl border border-blue-300/15 bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-7 sm:p-9">

          <h2 className="text-2xl font-bold">
            Interested in the project?
          </h2>

          <p className="mt-3 max-w-2xl leading-7 text-slate-400">
            Get in touch about this application, share feedback,
            or discuss a custom software project.
          </p>

          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-blue-100"
          >
            Get in touch
            <ArrowRight size={16} />
          </Link>

        </div>

      </section>
    </main>
  );
}