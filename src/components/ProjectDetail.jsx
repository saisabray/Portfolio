"use client";

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const ProjectDetail = ({ project }) => {
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    const ctx = gsap.context(() => {
      // Immersive Hero Parallax
      gsap.to(imageRef.current, {
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        },
        y: 200,
        scale: 1.2,
        ease: "none"
      });

      // Text reveal animations
      gsap.from(".reveal-item", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "expo.out"
      });

      // Section animations
      gsap.utils.toArray(".content-section").forEach((section) => {
        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
          },
          y: 40,
          opacity: 0,
          duration: 1,
          ease: "power3.out"
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [project]);

  if (!project) {
    return (
      <div className="min-h-screen bg-base-100 flex flex-col items-center justify-center text-white p-8">
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <p className="text-xl mb-8">Project not found</p>
        <Link href="/#projects" className="btn btn-primary">
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <main ref={containerRef} className="min-h-screen bg-[#050505] text-white selection:bg-primary selection:text-black">
      {/* Immersive Hero Header */}
      <section ref={heroRef} className="relative h-[85vh] w-full overflow-hidden flex items-center justify-center">
        <div ref={imageRef} className="absolute inset-0 z-0">
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050505] z-10"></div>

        <div className="relative z-20 max-w-5xl px-6 text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <Link 
              href="/#projects" 
              className="inline-flex items-center gap-2 mb-8 text-xs font-bold uppercase tracking-[0.3em] text-primary hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              Back to Workspace
            </Link>
          </motion.div>
          
          <h1 className="reveal-item text-6xl md:text-8xl font-black font-space-grotesk tracking-tight leading-[0.9] mb-8">
            {project.title}
          </h1>
          
          <div className="reveal-item flex flex-wrap justify-center gap-4 mb-12">
            {project.tags.map((tag, i) => (
              <span key={i} className="px-4 py-1.5 rounded-full border border-white/20 text-[10px] font-bold uppercase tracking-widest bg-white/5 backdrop-blur-sm">
                {tag}
              </span>
            ))}
          </div>

          <div className="reveal-item flex gap-4 justify-center">
            <a 
              href={project.link} 
              target="_blank" 
              className="px-8 py-4 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:scale-105 transition-transform"
            >
              View Case Study
            </a>
            <a 
              href={project.github} 
              target="_blank" 
              className="px-8 py-4 bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest rounded-full hover:bg-white/10 transition-colors"
            >
              Source Code
            </a>
          </div>
        </div>
      </section>

      {/* Narrative Content */}
      <div className="max-w-4xl mx-auto px-6 py-24 space-y-32">
        {/* Project Brief */}
        <section className="content-section grid md:grid-cols-12 gap-12 items-start">
           <div className="md:col-span-4 sticky top-32 space-y-8">
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-2">My Role</h4>
                <p className="text-lg font-bold text-white">{project.role || "Lead Developer"}</p>
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-2">Duration</h4>
                <p className="text-lg font-bold text-white">{project.year || "2024"}</p>
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-4">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs text-gray-400 font-mono">#{tag.toLowerCase()}</span>
                  ))}
                </div>
              </div>
           </div>

           <div className="md:col-span-8">
              <h2 className="text-3xl font-bold font-space-grotesk mb-8 flex items-center gap-4">
                <span className="w-12 h-1 bg-primary"></span>
                The Mission
              </h2>
              <p className="text-xl text-gray-300 leading-relaxed font-manrope">
                {project.fullDescription}
              </p>
           </div>
        </section>

        {/* Feature Grid */}
        <section className="content-section">
          <h2 className="text-3xl font-bold font-space-grotesk mb-16 text-center">Core Pillars</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Strategic Architecture", desc: "Built for scalability and modularity from the ground up." },
              { title: "Fluid Experience", desc: "Leveraging modern animation libraries for seamless transitions." },
              { title: "Performance First", desc: "Optimized delivery for a lightning-fast user experience." }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-3xl bg-neutral/40 border border-white/5 hover:border-primary/30 transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-xl">star</span>
                </div>
                <h3 className="text-lg font-bold mb-3">{feature.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="content-section text-center py-20 bg-primary/5 rounded-[3rem] border border-primary/10">
           <h2 className="text-4xl md:text-5xl font-black font-space-grotesk mb-8">Ready to see more?</h2>
           <Link 
            href="/#projects" 
            className="inline-flex items-center gap-4 px-10 py-5 bg-white text-black font-black uppercase tracking-widest rounded-full hover:bg-primary transition-colors"
           >
             Explore All Projects
             <span className="material-symbols-outlined">east</span>
           </Link>
        </section>
      </div>
    </main>
  );
};

export default ProjectDetail;
