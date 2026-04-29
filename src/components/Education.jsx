"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const Education = () => {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);

  const educationData = [
    {
      period: '2026-Present',
      title: 'B.Sc. In Computer Science & Engineering',
      institution: 'Uttara University',
      description: 'Currently pursuing my studies with a focus on Software Development, Data Structures, and Web Technologies.',
    },
    {
      period: '2020-2024',
      title: 'Diploma In Computer Science & Engineering',
      institution: 'Jashore Polytechnic Institute',
      description: 'Completed with distinction, focusing on programming fundamentals and computer systems.',
    },
    {
      period: '2020',
      title: 'SSC',
      institution: "Tongi Pilot School & Girl's College",
      description: 'Completed with distinction, demonstrating a strong foundation in core academic subjects.',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the vertical line
      gsap.from(".timeline-line", {
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 80%",
          end: "bottom 20%",
          scrub: true,
        },
        scaleY: 0,
        transformOrigin: "top center",
        ease: "none"
      });

      // Stagger items reveal
      gsap.from(".education-item", {
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 80%",
        },
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.3,
        ease: "power3.out"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-8 max-w-7xl mx-auto" id="education">
      <div className="flex items-center gap-4 mb-12">
        <span className="material-symbols-outlined text-slate-400 text-4xl">school</span>
        <h2 className="text-4xl font-bold text-white font-space-grotesk">Education</h2>
      </div>

      <div ref={timelineRef} className="relative space-y-12">
        {/* Animated Vertical Line */}
        <div className="timeline-line absolute left-0 sm:left-1/2 top-0 bottom-0 w-[2px] bg-primary/30 sm:-translate-x-1/2 hidden sm:block"></div>

        {educationData.map((item, index) => (
          <div key={index} className={`education-item flex flex-col sm:flex-row gap-8 relative ${index % 2 === 0 ? 'sm:flex-row-reverse' : ''}`}>
            {/* Dot on the timeline */}
            <div className="absolute left-0 sm:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-base-100 sm:-translate-x-1/2 top-2 z-10 hidden sm:block shadow-[0_0_10px_rgba(52,211,153,0.5)]"></div>

            <div className={`sm:w-1/2 ${index % 2 === 0 ? 'sm:pl-12' : 'sm:pr-12 text-right'}`}>
              <div className="bg-neutral p-8 rounded-2xl border border-white/5 shadow-xl hover:border-primary/30 transition-colors">
                <span className="text-primary font-bold text-sm tracking-widest">{item.period}</span>
                <h3 className="text-xl font-bold text-white mt-2 mb-1">{item.title}</h3>
                <div className="text-slate-400 font-medium mb-4">{item.institution}</div>
                <p className="text-sm text-slate-500 leading-relaxed font-manrope">{item.description}</p>
              </div>
            </div>
            <div className="sm:w-1/2"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
