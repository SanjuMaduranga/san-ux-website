import { Link } from "react-router-dom";

import { SecondaryButton } from "./buttons";

const Footer = () => {
  return (
    <footer className="bg-darkbg text-gray-400 pt-16 pb-8 mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-heading bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              San UX
            </h3>
            <p className="text-sm font-body leading-relaxed">
              Modern IT solutions focused on premium UX/UI, scalable web
              development, AI-powered systems, and creative design.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-heading mb-4">Services</h4>
            <ul className="space-y-2 text-sm font-body">
              <li>
                <Link to="/services/web" className="hover:text-blue-400 transition">
                  Web Development
                </Link>
              </li>
              <li>
                <Link to="/services/uiux" className="hover:text-blue-400 transition">
                  UI / UX Design
                </Link>
              </li>
              <li>
                <Link to="/services/ai" className="hover:text-blue-400 transition">
                  AI Related
                </Link>
              </li>
              <li>
                <Link to="/services/graphic" className="hover:text-blue-400 transition">
                  Graphic Design
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-heading mb-4">Company</h4>
            <ul className="space-y-2 text-sm font-body">
              <li>
                <Link to="/" className="hover:text-blue-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-blue-400 transition">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/ai" className="hover:text-blue-400 transition">
                  AI Tools
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-400 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="space-y-4">
            <h4 className="text-white font-heading">Start a Project</h4>
            <p className="text-sm font-body">
              Have an idea? Let’s build something exceptional together.
            </p>
            <SecondaryButton to="/contact">
              Get Started
            </SecondaryButton>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col md:flex-row justify-between items-center text-xs font-body text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} San UX. All rights reserved.</p>
          <p className="bg-gradient-to-r from-gray-300 to-gray-500 bg-clip-text text-transparent">
            Designed & Developed by San UX
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;