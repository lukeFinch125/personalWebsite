'use client'

import { Navbar } from "./navbar";

import { useEffect, useState } from 'react';

export default function Home() {

  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const scrolled = scrollTop / docHeight;
      setScrollPercent(scrolled);
    };

  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className="h-[200vh] bg-no-repeat bg-center relative overflow-hidden"
      style={{
        backgroundImage: "url('/reactSample.png')",
        backgroundSize: 'auto 200%', // image is twice as tall as the viewport
        backgroundPositionY: `${scrollPercent * 100}%`,
      }}
    >
      <div className="relative z-10 h-[200vh] flex flex-col justify-center items-center text-white">
        <Navbar />
        <h1 className="text-5xl font-bold drop-shadow-lg">Scroll Down</h1>
        <p className="mt-6 text-lg">Watch the background slowly reveal.</p>
      </div>
    </div>
  );
}
