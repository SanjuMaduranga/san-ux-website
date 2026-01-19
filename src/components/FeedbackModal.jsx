import { useState } from "react";
import { FaTimes } from "react-icons/fa";

const FeedbackModal = ({ isOpen, onClose, onSubmit }) => {
  const [form, setForm] = useState({
    name: "",
    role: "",
    company: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.message) return;

    onSubmit({
      ...form,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    });

    setForm({
      name: "",
      role: "",
      company: "",
      message: "",
    });

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-2xl bg-darkbg p-8 border border-white/10 shadow-2xl">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition"
        >
          <FaTimes size={18} />
        </button>

        <h3 className="text-2xl font-heading text-white mb-6">
          Share Your Feedback
        </h3>

        <div className="space-y-4">
          <input
            name="name"
            placeholder="Name *"
            value={form.name}
            onChange={handleChange}
            className="
              w-full px-4 py-3 rounded-xl
              bg-black/30 border border-white/10
              text-white placeholder-gray-500
              focus:outline-none focus:border-blue-500/50
            "
          />

          <input
            name="role"
            placeholder="Role (optional)"
            value={form.role}
            onChange={handleChange}
            className="
              w-full px-4 py-3 rounded-xl
              bg-black/30 border border-white/10
              text-white placeholder-gray-500
              focus:outline-none focus:border-blue-500/50
            "
          />

          <input
            name="company"
            placeholder="Company (optional)"
            value={form.company}
            onChange={handleChange}
            className="
              w-full px-4 py-3 rounded-xl
              bg-black/30 border border-white/10
              text-white placeholder-gray-500
              focus:outline-none focus:border-blue-500/50
            "
          />

          <textarea
            name="message"
            placeholder="Your feedback *"
            value={form.message}
            onChange={handleChange}
            rows="4"
            className="
              w-full px-4 py-3 rounded-xl
              bg-black/30 border border-white/10
              text-white placeholder-gray-500
              focus:outline-none focus:border-blue-500/50
              resize-none
            "
          />

          <button
            onClick={handleSubmit}
            className="
              w-full py-3 rounded-xl font-semibold
              bg-gradient-to-r from-blue-500 to-purple-600
              hover:opacity-90 hover:scale-[1.02]
              transition-all duration-300
            "
          >
            Submit Feedback
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackModal;