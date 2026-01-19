import React from "react";

import { PrimaryButton, SecondaryButton } from "./buttons";

const CTA = () => {
  return (
    <section className="w-full bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl p-12 my-16 mx-auto max-w-7xl text-center shadow-2xl">
      <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
        Ready to Transform Your Digital Experience?
      </h2>
      <p className="text-gray-200 text-lg md:text-xl mb-8 font-body">
        Let's build something amazing together. Contact us and start your project today!
      </p>
      <div className="flex flex-col md:flex-row justify-center gap-4">
        <SecondaryButton to="/contact">
          Get Started
        </SecondaryButton>
        <SecondaryButton to="/portfolio">
          View Portfolio
        </SecondaryButton>
      </div>
    </section>
  );
};

export default CTA; 