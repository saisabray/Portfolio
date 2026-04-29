import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="flex flex-col md:flex-row justify-between items-center p-12  text-neutral-content border-t border-white/10 max-w-7xl mx-auto gap-8">
      <aside className="items-center grid-flow-col">
        <div className="text-xl font-black text-white uppercase font-space-grotesk tracking-tighter">
          Saishab Ray
        </div>
      </aside>
      <p className="text-primary font-space-grotesk uppercase text-[10px] tracking-widest">
        © 2026 Saishab Ray. All rights reserved.
      </p>
      <nav className="flex gap-8">
        <Link
          className="text-gray-500 hover:text-primary transition-colors font-space-grotesk uppercase text-[10px] tracking-widest"
          href="https://github.com/saisabray"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </Link>
        <Link
          className="text-gray-500 hover:text-primary transition-colors font-space-grotesk uppercase text-[10px] tracking-widest"
          href="https://www.linkedin.com/in/saishab-ray/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </Link>
        <Link
          className="text-gray-500 hover:text-primary transition-colors font-space-grotesk uppercase text-[10px] tracking-widest"
          href="https://www.facebook.com/saisab.roy.14"
          target="_blank"
          rel="noopener noreferrer"
        >
          Facebook
        </Link>
      </nav>
    </footer>
  );
};

export default Footer;
