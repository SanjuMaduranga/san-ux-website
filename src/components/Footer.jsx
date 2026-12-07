import { Link } from "react-router-dom";
import { ArrowUpRight, Github, Mail } from "lucide-react";

const Footer = () => <footer className="mt-20 border-t border-white/[0.07] bg-[#080a10] pb-8 pt-14 text-slate-400">
  <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
    <div><Link to="/" className="inline-block"><img src="/assets/logo0.png" alt="SAN UX" className="h-10 w-auto"/></Link><p className="mt-5 max-w-xs text-sm leading-7">Independent digital studio creating thoughtful websites, software, and digital experiences.</p><a href="https://github.com/SanjuMaduranga" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white"><Github size={16}/> GitHub <ArrowUpRight size={13}/></a></div>
    <div><h3 className="mb-4 text-sm font-semibold text-white">Explore</h3><ul className="space-y-3 text-sm"><li><Link to="/" className="hover:text-white">Home</Link></li><li><Link to="/services" className="hover:text-white">Services</Link></li><li><Link to="/applications" className="hover:text-white">Applications</Link></li><li><Link to="/ai" className="hover:text-white">AI Tools</Link></li></ul></div>
    <div><h3 className="mb-4 text-sm font-semibold text-white">Services</h3><ul className="space-y-3 text-sm"><li><Link to="/services/web" className="hover:text-white">Web Development</Link></li><li><Link to="/services/uiux" className="hover:text-white">UI/UX Design</Link></li><li><Link to="/services/ai" className="hover:text-white">AI Solutions</Link></li><li><Link to="/services/graphic" className="hover:text-white">Graphic Design</Link></li></ul></div>
    <div><h3 className="mb-4 text-sm font-semibold text-white">Let's connect</h3><p className="text-sm leading-6">Have a project or product idea? Let's talk.</p><Link to="/contact" className="mt-4 inline-flex items-center gap-2 text-sm text-blue-300 hover:text-blue-200"><Mail size={15}/> Contact SAN UX <ArrowUpRight size={13}/></Link></div>
  </div>
  <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-white/[0.07] px-5 pt-6 text-xs sm:px-8 md:flex-row md:items-center md:justify-between"><p>© {new Date().getFullYear()} SAN UX. All rights reserved.</p><p>Designed & developed independently.</p></div>
</footer>;
export default Footer;
