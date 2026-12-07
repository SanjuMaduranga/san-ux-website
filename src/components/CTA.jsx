import { ArrowRight } from "lucide-react";
import { PrimaryButton, SecondaryButton } from "./buttons";

export default function CTA({ title = "Ready to build something meaningful?", description = "Tell us about your idea and let's make it real.", buttonText = "Get Started", buttonLink = "/contact", secondaryText, secondaryLink }) {
  return <section className="mx-auto my-16 w-[calc(100%-2.5rem)] max-w-7xl overflow-hidden rounded-[28px] border border-white/10 bg-[radial-gradient(ellipse_at_top_left,rgba(59,130,246,.28),transparent_55%),linear-gradient(120deg,#151a2a,#11121b)] px-6 py-14 text-center shadow-2xl sm:px-12 md:py-20">
    <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-white md:text-4xl">{title}</h2>
    <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">{description}</p>
    <div className="mt-8 flex flex-wrap justify-center gap-3"><PrimaryButton to={buttonLink}>{buttonText} <ArrowRight size={16}/></PrimaryButton>{secondaryText && <SecondaryButton to={secondaryLink || "/applications"}>{secondaryText}</SecondaryButton>}</div>
  </section>;
}
