import React from "react";
import { Link } from "react-router-dom";
import { PrimaryButton, SecondaryButton } from "../components/buttons";

import ParticleNetwork from "../components/ParticleNetwork";
import CTA from "../components/CTA";
import Contact from "../pages/Contact";
import Tesmonials from "../components/Tesmonials";

const Home = () => {
  return (
    <div className="relative w-full min-h-screen text-white font-body bg-darkbg overflow-hidden">

      {/* ===== Hero Section ===== */}
      <section className="relative w-full h-screen flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Background Video */}
        <video
          src="/assets/animation.mp4"
          autoPlay
          loop
          muted
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-darkbg/60"></div>

        {/* Particle Network */}
        <ParticleNetwork dotCount={40} />

        {/* Hero Content */}
        <div className="relative z-10 px-6 md:px-12">
          <h1 className="text-4xl md:text-6xl font-heading font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent mb-6">
            Welcome to San UX
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Innovating the future with modern UI/UX, AI solutions, and creative digital experiences.
          </p>
          <div className="flex justify-center gap-6">
            <PrimaryButton to="/services">
              Explore Services
            </PrimaryButton>
            <SecondaryButton to="/ai">
              Explore AI Tools
            </SecondaryButton>
          </div>
        </div>
      </section>

      {/* ===== About Us Section ===== */}
      <section className="relative max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="relative bg-darkbg/80 backdrop-blur-md rounded-2xl p-8 md:p-16 overflow-hidden shadow-xl">
          {/* Particle Network */}
          <ParticleNetwork dotCount={20} />

          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
            About Us
          </h2>
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
            At San UX, we blend creativity and technology to craft unique digital experiences.
            From futuristic UI/UX designs to AI-powered solutions, our mission is to help your business
            thrive in the digital age. Our team of innovators constantly pushes the boundaries of design
            and technology to deliver results that inspire and engage.
          </p>
        </div>
      </section>

      {/* ===== CTA Section ===== */}
      <CTA
        title="Ready to Elevate Your Digital Experience?"
        description="Partner with San UX and transform your ideas into futuristic, innovative solutions."
        buttonText="Get Started"
        buttonLink="/services"
      />

      <Tesmonials />
      <Contact />
      
    </div>
  );
};

export default Home;