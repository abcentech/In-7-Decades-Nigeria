
import React, { useRef, useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Foundation from './components/Foundation';
import Creed from './components/Creed';
import Role from './components/Role';
import Inheritance from './components/Inheritance';
import Blueprints from './components/Blueprints';
import Footer from './components/Footer';
import { SECTION_IDS } from './constants';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const sectionRefs = useRef<{[key: string]: HTMLElement | null}>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -60% 0px', threshold: 0 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        sectionRefs.current[id] = el;
        observer.observe(el);
      }
    });

    return () => {
      SECTION_IDS.forEach((id) => {
        if (sectionRefs.current[id]) {
          observer.unobserve(sectionRefs.current[id]!);
        }
      });
    };
  }, []);

  return (
    <div className="bg-slate-50 text-slate-900">
      <Header activeSection={activeSection} />
      <main>
        <Hero />
        <Foundation />
        <Creed />
        <Role />
        <Inheritance />
        <Blueprints />
      </main>
      <Footer />
    </div>
  );
};

export default App;
