"use client";
import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { motion } from 'framer-motion';

const Hero = () => {
  const heroRef = useRef(null);

  const socialLinks = [
    {
      name: 'GitHub',
      href: 'https://github.com/saisabray',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.416-4.041-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      )
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/saisab.roy.14',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2"/>
          <path d="M16.671 15.458l.532-3.47h-3.328V9.739c0-.949.465-1.874 1.956-1.874h1.513V4.912s-1.374-.235-2.686-.235c-2.741 0-4.533 1.662-4.533 4.669v2.628H7.078v3.47h3.047v8.385a12.09 12.09 0 001.438.086c.49 0 .974-.031 1.45-.086v-8.385h2.796z" fill="white"/>
        </svg>
      )
    },
    {
      name: 'WhatsApp',
      href: 'https://wa.me/8801635141786',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" fill="#25D366"/>
        </svg>
      )
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero text reveal animation
      gsap.from(".hero-reveal", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power4.out",
      });

      // Background glow animation
      gsap.to(".hero-glow", {
        opacity: 0.8,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <header ref={heroRef} className="max-w-7xl mx-auto px-8 pt-32 pb-32 flex flex-col md:flex-row items-center gap-16 relative overflow-hidden" id="Home">
      <div className="flex-1 space-y-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center px-4 py-2 bg-white/5 rounded-full border border-white/10"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse mr-3"></span>
          <span className="font-manrope text-emerald-400/80 uppercase tracking-widest text-xs">
            Frontend / Full Stack Developer
          </span>
        </motion.div>
        
        <h1 className="text-5xl md:text-7xl font-bold font-space-grotesk text-white leading-tight">
          <div className="overflow-hidden">
            <div className="hero-reveal">Hello,Myself</div>
          </div>
          <div className="overflow-hidden">
            <div className="hero-reveal text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-slate-300">
              Saishab Ray
            </div>
          </div>
        </h1>

        <p className="hero-reveal text-lg md:text-xl font-manrope text-slate-400 max-w-xl">
         A Web developer focused on building clean, responsive, and modern web interfaces. I enjoy creating smooth, interactive user experiences using Next.js and modern animation tools. Always learning and improving to build better, faster web apps.
        </p>

        <div className="flex flex-wrap gap-4 pt-4 hero-reveal">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/document/cv.pdf"
            download
            className="bg-white text-slate-900 font-bold px-8 py-4 rounded-lg flex items-center gap-2 transition-all hover:bg-emerald-400 hover:text-white shadow-lg"
          >
            <span className="material-symbols-outlined">download</span>
            Download Resume
          </motion.a>
          
          <div className="flex gap-4 items-center pl-4">
            {socialLinks.map((social, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Link
                  className="w-12 h-12 bg-white/5 flex items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 transition-all border border-white/5"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  {social.icon}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 relative">
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-full aspect-square max-w-md mx-auto relative z-10"
        >
          <div className="hero-glow absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-slate-600/20 rounded-[2rem] blur-3xl opacity-30"></div>
          <Image
            src="/images/me.png"
            alt="Developer Portrait"
            width={500}
            height={500}
            className="w-full h-full object-cover rounded-[2rem] border border-white/10 filter grayscale contrast-125 brightness-90 hover:grayscale-0 transition-all duration-700 shadow-2xl"
          />
        </motion.div>
      </div>
    </header>
  );
};

export default Hero;
