
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="text-center py-20 px-4 bg-white">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
            Building Nigeria as One Nation
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-slate-600">
            Drawing inspiration from Nehemiah 2:20
        </p>
        <div className="mt-8 max-w-3xl mx-auto text-xl font-semibold text-green-800 bg-green-50 p-6 rounded-lg border-l-4 border-green-500 shadow-md">
            <blockquote>
                "We His servants will arise and build, because we have a RIGHT, a PORTION, and an INHERITANCE."
            </blockquote>
        </div>
    </section>
  );
};

export default Hero;
