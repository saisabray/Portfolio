"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal text
      gsap.from(".about-text", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
      });

      // Animate code window
      gsap.from(".code-window", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power4.out"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-8 max-w-7xl mx-auto" id="about">
      <div className="grid md:grid-cols-2 gap-24 items-start">
        <div>
          <h2 className="about-text text-4xl font-bold text-white mb-8 font-space-grotesk">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="space-y-6 text-on-surface-variant text-lg font-manrope">
            <p className="about-text">
              Hi! I'm Saishab Ray, an aspiring Full Stack Developer based in
              Dhaka, Bangladesh. Currently pursuing my studies at Uttara
              University, I am passionate about building modern, responsive web
              applications using HTML, CSS, JavaScript, and React.
            </p>
            <p className="about-text">
              I enjoy learning new technologies and applying them to real-world
              projects. I actively contribute to GitHub and explore open-source
              opportunities to enhance my skills. My goal is to become a skilled
              Full Stack Developer and contribute to impactful software
              solutions that improve user experiences.
            </p>
          </div>
        </div>
        <div className="code-window rounded-xl overflow-hidden shadow-2xl bg-neutral/50 backdrop-blur-sm border border-white/5 hover:border-primary/20 transition-colors">
          <div className="px-4 py-3 border-b border-white/10 flex items-center gap-2 bg-white/5">
            <div className="w-3 h-3 rounded-full bg-error/50"></div>
            <div className="w-3 h-3 rounded-full bg-warning/50"></div>
            <div className="w-3 h-3 rounded-full bg-success/50"></div>
            <span className="text-[10px] text-gray-500 font-mono ml-4">stack.json</span>
          </div>

          <div className="p-8 font-mono text-sm leading-relaxed">
            <div className="text-secondary">{'{'}</div>

            <div className="pl-4">
              <span className="text-primary">"languages"</span>: [
              <span className="text-accent">"JavaScript"</span>
              <span className="text-accent">"C++"</span>
              ],
            </div>

            <div className="pl-4">
              <span className="text-primary">"frontend"</span>: [
              <span className="text-accent">"HTML5"</span>,
              <span className="text-accent">"CSS3"</span>,
              <span className="text-accent">"Tailwind CSS"</span>,
              <span className="text-accent">"React"</span>,
              <span className="text-accent">"Next.js"</span>
              ],
            </div>
            <div className="pl-4">
              <span className="text-primary">"database"</span>: [
              <span className="text-accent">"MongoDB"</span>
              ],
            </div>
            <div className="pl-4">
              <span className="text-primary">"status"</span>:
              <span className="text-accent">"Still learning & growing"</span>
            </div>
             


            <div className="text-secondary">{'}'}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
