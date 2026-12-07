import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { PrimaryButton } from "./buttons";

const serviceLinks = [
  { name: "Web Development", href: "/services/web" },
  { name: "UI/UX Design", href: "/services/uiux" },
  { name: "AI Solutions", href: "/services/ai" },
  { name: "Graphic Design", href: "/services/graphic" },
];

const linkClass = ({ isActive }) =>
  `text-sm transition-colors ${isActive ? "text-blue-300" : "text-slate-300 hover:text-white"}`;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
    setServicesOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#090b12]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" onClick={closeMenu} aria-label="SAN UX home" className="shrink-0">
          <img src="/assets/logo0.png" alt="SAN UX" className="h-10 w-auto object-contain" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <div className="group relative py-6">
            <button className="flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-white" aria-haspopup="true">
              Services <ChevronDown size={14} />
            </button>
            <div className="invisible absolute left-1/2 top-[62px] w-56 -translate-x-1/2 translate-y-2 rounded-2xl border border-white/10 bg-[#111522] p-2 opacity-0 shadow-2xl transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              {serviceLinks.map((item) => <Link key={item.href} to={item.href} className="block rounded-xl px-3 py-2.5 text-sm text-slate-300 hover:bg-white/[0.06] hover:text-white">{item.name}</Link>)}
              <Link to="/services" className="mt-1 flex items-center justify-between border-t border-white/10 px-3 pt-3 text-sm text-blue-300">All services <ArrowUpRight size={14} /></Link>
            </div>
          </div>
          <NavLink to="/applications" className={linkClass}>Applications</NavLink>
          <NavLink to="/ai" className={linkClass}>AI Tools</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
        </nav>

        <div className="hidden md:block"><PrimaryButton to="/contact" className="!rounded-full !px-5 !py-2.5 !text-sm">Start a project <ArrowUpRight size={15} /></PrimaryButton></div>
        <button type="button" onClick={() => setIsOpen(!isOpen)} className="rounded-lg border border-white/10 p-2 text-white md:hidden" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen}>
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {isOpen && <nav className="border-t border-white/10 bg-[#090b12] px-5 py-5 md:hidden" aria-label="Mobile navigation">
        <div className="mx-auto flex max-w-7xl flex-col gap-1">
          <Link onClick={closeMenu} to="/" className="rounded-lg px-3 py-3 text-slate-200 hover:bg-white/5">Home</Link>
          <button onClick={() => setServicesOpen(!servicesOpen)} className="flex items-center justify-between rounded-lg px-3 py-3 text-left text-slate-200 hover:bg-white/5">Services <ChevronDown size={16} className={servicesOpen ? "rotate-180" : ""} /></button>
          {servicesOpen && <div className="ml-3 flex flex-col border-l border-white/10 pl-3">{serviceLinks.map((item) => <Link key={item.href} onClick={closeMenu} to={item.href} className="rounded-lg px-3 py-2.5 text-sm text-slate-400 hover:text-white">{item.name}</Link>)}<Link onClick={closeMenu} to="/services" className="px-3 py-2.5 text-sm text-blue-300">All services</Link></div>}
          <Link onClick={closeMenu} to="/applications" className="rounded-lg px-3 py-3 text-slate-200 hover:bg-white/5">Applications</Link>
          <Link onClick={closeMenu} to="/ai" className="rounded-lg px-3 py-3 text-slate-200 hover:bg-white/5">AI Tools</Link>
          <Link onClick={closeMenu} to="/contact" className="rounded-lg px-3 py-3 text-slate-200 hover:bg-white/5">Contact</Link>
          <Link to="/contact" onClick={closeMenu} className="mt-3 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white">Start a project</Link>
        </div>
      </nav>}
    </header>
  );
}
