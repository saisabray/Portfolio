"use client";
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

// Register ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const Projects = ({ projectsData = [] }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal cards one by one as they enter the viewport
      gsap.utils.toArray(".project-card").forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            toggleActions: "play none none none"
          },
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          delay: i * 0.1 // Small staggered delay based on index for a cascading effect
        });
      });

      // Parallax effect for title
      gsap.to(".projects-title", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
        y: -30,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-8 max-w-7xl mx-auto" id="projects">
      <div className="flex justify-between items-end mb-12">
        <h2 className="projects-title text-4xl font-bold text-white font-space-grotesk">
          My <span className="text-primary">Projects</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {projectsData && projectsData.length > 0 ? (
          projectsData.map((project, index) => (
            <motion.div
              key={project.id || index}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="project-card card bg-neutral border border-white/10 rounded-xl hover:border-primary transition-all group overflow-hidden shadow-xl opacity-0" 
              style={{ opacity: 1 }} // Fallback if JS fails, but GSAP will handle the "from" 0
            >
              <Link href={`/projects/${project.id}`} className="group">
                <figure className="relative h-48 overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white font-bold uppercase tracking-widest text-xs border border-white px-4 py-2">
                      View Details
                    </span>
                  </div>
                </figure>
              </Link>

              <div className="card-body p-8">
                <Link href={`/projects/${project.id}`}>
                  <h3 className="text-xl font-bold text-white mb-3 font-space-grotesk hover:text-primary transition-colors cursor-pointer">{project.title}</h3>
                </Link>

                <p className="text-gray-400 text-sm mb-4 line-clamp-3 font-manrope">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags && project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="badge badge-outline border-primary text-primary font-bold uppercase text-[10px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="card-actions">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full">
                    <Link
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline w-full btn-sm h-12 border-white/10 text-white hover:bg-white hover:text-black font-bold uppercase tracking-widest transition-all"
                    >
                      Live Preview
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-3 text-center py-20 text-gray-500">
            No projects found.
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
