
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Code2,
  Download,
  Monitor,
  Package,
  ShieldCheck,
  Sparkles,
  Layers3,
} from "lucide-react";

import applications from "../data/applications";

// ==========================================
// APPLICATION VISUAL
// ==========================================


function ApplicationVisual({ application }) {
  const iconMap = {
    pos: Monitor,
    inventory: Package,
  };

  const Icon = iconMap[application.preview?.type] || Package;

  return (
    <div className="relative flex min-h-[250px] items-center justify-center overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_at_50%_45%,rgba(59,130,246,.20),transparent_65%)] p-8">

      {/* FEATURED / CATEGORY LABEL */}
      <div className="absolute left-7 top-7 flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-xs text-emerald-200">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />

        {application.featured
          ? "Featured application"
          : application.category}
      </div>

      {/* APPLICATION ICON */}
      <div className="relative flex h-36 w-36 flex-col items-center justify-center rounded-[32px] border border-white/15 bg-[#10182b]/90 shadow-[0_25px_80px_rgba(0,0,0,.4)] transition duration-500 group-hover:scale-105 group-hover:-translate-y-1">

        <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl">

          {application.icon ? (
            <img
              src={application.icon}
              alt={`${application.name} icon`}
              className="h-full w-full object-contain"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-2xl border border-blue-300/20 bg-blue-400/10 text-blue-300">
              <Icon size={38} strokeWidth={1.5} />
            </div>
          )}

        </div>

        <span className="mt-3 text-sm font-bold tracking-wider text-white">
          SAN UX
        </span>

        <span className="mt-1 text-[10px] uppercase tracking-widest text-slate-500">
          {application.shortName || application.name}
        </span>

      </div>
    </div>
  );
}


// ==========================================
// APPLICATION CARD
// ==========================================

function ApplicationCard({ application }) {
  const isAvailable = application.status === "Available";

  const version =
    application.availability?.version ||
    (isAvailable ? "Available" : "Coming soon");

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#151b2b] to-[#0e111a] shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30">

      <ApplicationVisual application={application} />

      <div className="flex flex-1 flex-col p-7 sm:p-8">

        <div className="flex flex-wrap items-center gap-2 text-xs">

          <span className="rounded-full bg-white/[0.07] px-3 py-1.5 text-slate-300">
            {application.category}
          </span>

          <span
            className={`rounded-full border px-3 py-1.5 ${
              isAvailable
                ? "border-emerald-300/20 bg-emerald-300/10 text-emerald-200"
                : "border-amber-300/20 bg-amber-300/[0.08] text-amber-200"
            }`}
          >
            {application.status}
          </span>

        </div>

        <h2 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
          {application.name}
        </h2>

        <p className="mt-3 flex-1 text-sm leading-7 text-slate-400">
          {application.description}
        </p>

        <div className="mt-6 space-y-3 border-t border-white/10 pt-5">

          <div className="flex items-center gap-2 text-sm text-slate-300">
            <Monitor size={16} className="shrink-0 text-blue-300" />
            {application.platform.join(" / ")}
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-300">
            <Code2 size={16} className="shrink-0 text-blue-300" />
            {application.technologies.join(" / ")}
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-300">
            <Package size={16} className="shrink-0 text-blue-300" />
            Release: {version}
          </div>

        </div>

        <Link
          to={`/applications/${application.slug}`}
          className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-blue-100"
        >
          Explore application
          <ArrowRight size={16} />
        </Link>

      </div>
    </article>
  );
}

// ==========================================
// MAIN APPLICATIONS PAGE
// ==========================================

export default function Applications() {
  return (
    <main className="min-h-screen bg-[#090b12] pb-24 pt-32 text-white">

      <section className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* PAGE HERO */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.08] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">
            <Package size={14} />
            SAN UX Products
          </span>

          <h1 className="mt-7 text-4xl font-bold tracking-tight sm:text-6xl">
            Useful software.
            <br />

            <span className="bg-gradient-to-r from-blue-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent">
              Made to move work forward.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            Explore applications developed by SAN UX. Our goal is to make
            practical digital tools accessible, useful, and easy to get started with.
          </p>

        </div>

        {/* APPLICATION COUNT */}

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4">

          <div>
            <h2 className="text-2xl font-bold">
              Our Applications
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Discover our growing collection of software.
            </p>
          </div>

          <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300">
            {applications.length}{" "}
            {applications.length === 1
              ? "Application"
              : "Applications"}
          </span>

        </div>

        {/* DYNAMIC APPLICATION GRID */}

        <div className="mt-8 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {applications.map((application) => (
            <ApplicationCard
              key={application.id}
              application={application}
            />
          ))}

          {/* FUTURE APPLICATION PLACEHOLDER */}

          <div className="flex min-h-[420px] flex-col justify-center rounded-[28px] border border-dashed border-white/15 bg-white/[0.025] p-8 transition hover:border-blue-400/30 sm:p-10">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-blue-200">
              <Sparkles size={22} />
            </div>

            <h2 className="mt-6 text-2xl font-semibold">
              More tools are on the way
            </h2>

            <p className="mt-3 leading-7 text-slate-400">
              We are continuously working on useful applications and
              digital solutions. Have an idea for a useful tool?
              We would love to hear about it.
            </p>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition hover:text-blue-200"
            >
              Suggest an application
              <ArrowRight size={16} />
            </Link>

          </div>

        </div>

        {/* BENEFITS SECTION */}

        <div className="mt-20">

          <div className="mx-auto max-w-2xl text-center">

            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
              The SAN UX approach
            </span>

            <h2 className="mt-4 text-3xl font-bold">
              Software made with purpose.
            </h2>

            <p className="mt-4 leading-7 text-slate-400">
              We focus on building practical software that solves
              everyday problems and makes technology more accessible.
            </p>

          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <ShieldCheck className="text-blue-300" size={27} />

              <h3 className="mt-5 font-semibold">
                Transparent Releases
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Clear product information, release notes and
                application updates.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <Code2 className="text-blue-300" size={27} />

              <h3 className="mt-5 font-semibold">
                Open Source
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                We aim to make our software accessible and
                encourage community contributions.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <Download className="text-blue-300" size={27} />

              <h3 className="mt-5 font-semibold">
                Easy Downloads
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Simple installation guidance and convenient
                access to application releases.
              </p>
            </div>

          </div>

        </div>

        {/* CONTACT CTA */}

        <div className="mt-20 overflow-hidden rounded-[30px] border border-blue-400/20 bg-gradient-to-br from-blue-500/10 via-indigo-500/[0.06] to-purple-500/10 p-8 text-center sm:p-14">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-300/20 bg-blue-400/10 text-blue-300">
            <Layers3 size={27} />
          </div>

          <h2 className="mt-6 text-3xl font-bold sm:text-4xl">
            Have an idea for an application?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-400">
            Let's turn your ideas into useful digital solutions.
            Share your requirements with SAN UX.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-blue-100"
          >
            Let's talk
            <ArrowRight size={17} />
          </Link>

        </div>

      </section>

    </main>
  );
}