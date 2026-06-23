"use client";

import Scene from "./components/three/Scene";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Work from "./components/Work";
import Team from "./components/Team";
import Contact from "./components/Contact";

export default function MayxSite() {
  return (
    <main className="relative w-full">
      {/* Fixed 3D WebGL background — imported directly because
          R3F Canvas is SSR-safe and dynamic/ssr:false causes
          React Strict Mode to break WebGL context re-initialization */}
      <Scene />

      {/* HTML overlay — pointer-events-none lets the 3D canvas stay
          interactive in empty areas; each component re-enables events
          on its own interactive elements via pointer-events-auto */}
      <div className="relative z-10 w-full pointer-events-none">
        <Navbar />
        <Hero />
        <Services />
        <Work />
        <Team />
        <Contact />
      </div>
    </main>
  );
}
