"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-base-100/80 backdrop-blur-md border-b border-white/10">
      <div className="navbar max-w-7xl mx-auto px-4 md:px-8 py-2">
        <div className="navbar-start">
          <Link href="/" className="flex items-center gap-3 group cursor-pointer">
            <div className="flex flex-col -space-y-1">
              <span className="text-lg font-bold text-white tracking-tighter font-space-grotesk">
                Saishab <span className="text-emerald-400">Ray</span>
              </span>
              <span className="text-[10px] text-slate-500 font-medium tracking-[0.3em] uppercase">
                Creative Dev
              </span>
            </div>
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 font-space-grotesk tracking-tight gap-4">
            {[
              { name: 'Home', href: '/' },
              { name: 'Projects', href: '/#projects' },
              { name: 'About', href: '/#about' },
              { name: 'Contact', href: '/#contact' },
              { name: 'Education', href: '/#education' }
            ].map((link) => (
              <li key={link.name}>
                <motion.div
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                >
                  <Link 
                    className="text-gray-400 hover:text-white transition-colors relative group" 
                    href={link.href}
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all group-hover:w-full"></span>
                  </Link>
                </motion.div>
              </li>
            ))}
          </ul>
        </div>
        <div className="navbar-end">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/document/cv.pdf"
            download
            className="bg-emerald-400 text-white font-bold px-6 py-2 rounded-lg flex items-center gap-2 transition-all hover:bg-emerald-300 shadow-lg text-sm"
          >
            <span className="material-symbols-outlined text-[20px]">download</span>
            DOWNLOAD
          </motion.a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
