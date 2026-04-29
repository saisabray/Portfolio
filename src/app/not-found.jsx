"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-primary selection:text-black flex flex-col">
      <Navbar />
      
      <main className="flex-grow flex items-center justify-center px-6 py-32 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full -z-10"></div>
        
        <div className="max-w-2xl w-full text-center space-y-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-[12rem] md:text-[18rem] font-black font-space-grotesk leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-transparent select-none">
              404
            </h1>
            <div className="mt-[-4rem] md:mt-[-6rem]">
                <h2 className="text-4xl md:text-6xl font-bold font-space-grotesk mb-6">Lost in Space?</h2>
                <p className="text-lg md:text-xl text-slate-400 font-manrope max-w-md mx-auto leading-relaxed">
                  The page you're looking for has drifted into the void. Let's get you back to familiar coordinates.
                </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link 
              href="/" 
              className="group relative px-10 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-2">
                <span className="material-symbols-outlined">home</span>
                Return to Base
              </span>
            </Link>
            
            <Link 
              href="/#projects" 
              className="px-10 py-5 bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest rounded-full hover:bg-white/10 transition-colors"
            >
              View Projects
            </Link>
          </motion.div>
        </div>

        {/* Floating Particle Ornaments */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + i,
              repeat: -1,
              ease: "easeInOut",
            }}
            className={`absolute w-1 h-1 bg-primary rounded-full hidden md:block`}
            style={{
              top: `${20 + i * 30}%`,
              left: `${15 + i * 35}%`,
            }}
          />
        ))}
      </main>

      <Footer />
    </div>
  );
}
