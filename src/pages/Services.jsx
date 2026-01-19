import React from "react";
import ServiceCard from "../components/ServiceCard";
import services from "../data/services";

const Services = () => {
  return (
    <div className="min-h-screen bg-darkbg text-white font-body pt-32 pb-16 px-6 md:px-12">
      {/* Page Header */}
      <header className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-heading mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Our Services
        </h1>
        <p className="text-gray-400 text-lg md:text-xl">
          We provide premium solutions to transform your digital presence and boost your business.
        </p>
      </header>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <ServiceCard
            key={service.title}
            title={service.title}
            description={service.description}
            icon={service.icon}
            variant={service.variant} // optional, "gradient" | "silver"
          />
        ))}
      </section>
    </div>
  );
};

export default Services;