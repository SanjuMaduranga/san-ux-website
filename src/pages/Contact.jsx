import { useState } from "react";
import {
  FaCheck,
  FaPaperPlane,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);

      setTimeout(() => {
        setResetting(true);
        setTimeout(() => {
          setSubmitted(false);
          setResetting(false);
        }, 600);
      }, 5000);
    }, 1200);
  };

  return (
    <section className="min-h-screen pt-32 pb-24 px-6 bg-darkbg relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-32 left-24 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-32 right-24 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-heading text-white">
            Contact <span className="text-silver-gradient">sanUX</span>
          </h1>
          <p className="mt-4 text-gray-400 font-body">
            Let’s create futuristic digital experiences together
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* CONTACT DETAILS */}
          <div className="space-y-8">
            <h2 className="text-2xl font-heading text-white">
              Get in Touch
            </h2>
            <p className="text-gray-400 font-body">
              Reach us directly for projects, collaborations, or consultations.
            </p>

            <ContactItem
              icon={<FaEnvelope />}
              title="Email"
              value="asksanux@gmail.com"
            />
            <ContactItem
              icon={<FaPhoneAlt />}
              title="Phone"
              value="+94 76 212 5884"
            />
            <ContactItem
              icon={<FaMapMarkerAlt />}
              title="Location"
              value="Sri Lanka"
            />
          </div>

          {/* FORM CARD */}
          <div className="relative rounded-3xl bg-darkbg/80 backdrop-blur-xl border border-gray-800 shadow-2xl p-8 md:p-12 overflow-hidden">

            {/* Particles */}
            <div className="absolute top-6 left-10 w-2 h-2 bg-white/30 rounded-full animate-float" />
            <div className="absolute bottom-10 right-16 w-2 h-2 bg-white/20 rounded-full animate-float delay-2000" />
            <div className="absolute top-24 right-10 w-1.5 h-1.5 bg-white/40 rounded-full animate-float delay-4000" />

            {submitted ? (
              <SuccessMessage resetting={resetting} />
            ) : (
              <form
                onSubmit={handleSubmit}
                className={`space-y-6 transition-all duration-500 ${
                  resetting ? "opacity-0 scale-95" : "animate-fade-in"
                }`}
              >
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  className="input-field"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  className="input-field"
                />

                <textarea
                  rows="5"
                  placeholder="Your Message"
                  required
                  className="input-field resize-none"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full overflow-hidden rounded-xl
                  bg-gradient-to-r from-blue-600 to-purple-600 py-4
                  font-heading text-white shadow-xl
                  hover:shadow-blue-600/30 transition-all duration-300
                  disabled:opacity-60"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {loading ? "Sending..." : "Send Message"}
                    <FaPaperPlane className="group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

/* ---------------- CONTACT ITEM ---------------- */

const ContactItem = ({ icon, title, value }) => (
  <div className="flex items-center gap-5">
    <div className="w-12 h-12 flex items-center justify-center rounded-xl
      bg-gradient-to-br from-gray-200 to-gray-400 text-darkbg shadow-lg">
      {icon}
    </div>
    <div>
      <p className="text-sm text-gray-400 font-body">{title}</p>
      <p className="text-white font-body">{value}</p>
    </div>
  </div>
);

/* ---------------- SUCCESS MESSAGE ---------------- */

const SuccessMessage = ({ resetting }) => (
  <div
    className={`relative flex flex-col items-center justify-center py-20 text-center
    ${resetting ? "animate-fade-out" : "animate-scale-in"}`}
  >
    <div className="absolute w-40 h-40 rounded-full border border-gray-400/30 animate-spin-slow" />
    <div className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-gray-200/20 to-gray-400/20 blur-2xl animate-pulse" />

    <div className="relative z-10 w-20 h-20 flex items-center justify-center rounded-full
      bg-gradient-to-br from-gray-200 to-gray-400 text-darkbg shadow-2xl">
      <FaCheck className="text-3xl" />
    </div>

    <h3 className="mt-6 text-2xl font-heading text-white">
      Message Sent Successfully
    </h3>

    <p className="mt-2 text-gray-400 font-body max-w-sm">
      Thanks for contacting <span className="text-silver-gradient">sanUX</span>.
      We’ll get back to you soon.
    </p>
  </div>
);