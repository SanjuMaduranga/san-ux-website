import { useEffect, useState } from "react";
import TestimonialCard from "./TestimonialCard";
import FeedbackModal from "./FeedbackModal";
import testimonialsSeed from "../data/testimonialsSeed";

const STORAGE_KEY = "sanux_testimonials";

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [open, setOpen] = useState(false);

  // 🔐 Temporary admin flag (future auth / dashboard)
  const isAdmin = false;

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    setTestimonials(stored ? JSON.parse(stored) : testimonialsSeed);
  }, []);

  const saveTestimonials = (data) => {
    setTestimonials(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  const addFeedback = (feedback) => {
    saveTestimonials([feedback, ...testimonials]);
  };

  const deleteFeedback = (id) => {
    saveTestimonials(testimonials.filter((t) => t.id !== id));
  };

  // Split testimonials
  const featured = testimonials.slice(0, 3);      
  const remaining = testimonials.slice(3);         

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-heading text-white">
            Client Feedback
          </h2>
          <p className="text-gray-400 mt-4">
            Real experiences from people who worked with San UX
          </p>
        </div>

        {/* ===== Featured (Latest 3) ===== */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => (
            <TestimonialCard
              key={item.id}
              data={item}
              isAdmin={isAdmin}
              onDelete={deleteFeedback}
            />
          ))}
        </div>

        {/* ===== Horizontal Scroll (Older Feedbacks) ===== */}
        {remaining.length > 0 && (
          <div className="mt-16">
            <h3 className="text-lg font-heading text-gray-300 mb-6">
              More Feedback
            </h3>

            <div
              className="
                flex gap-6 overflow-x-auto pb-4
                scrollbar-thin scrollbar-thumb-white/10
              "
            >
              {remaining.map((item) => (
                <div key={item.id} className="min-w-[320px] max-w-[320px]">
                  <TestimonialCard
                    data={item}
                    isAdmin={isAdmin}
                    onDelete={deleteFeedback}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-20">
          <button
            onClick={() => setOpen(true)}
            className="
              px-8 py-4 rounded-2xl font-semibold
              bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200
              text-darkbg shadow-xl
              hover:scale-105 transition-all duration-300
            "
          >
            Leave Your Feedback
          </button>
        </div>
      </div>

      {/* Feedback Modal */}
      <FeedbackModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onSubmit={addFeedback}
      />
    </section>
  );
};

export default Testimonials;