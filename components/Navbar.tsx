"use client";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full backdrop-blur-lg bg-white/70 shadow-sm z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-5">

        <h1 className="text-2xl font-bold">
          Nova<span className="text-indigo-600">.</span>
        </h1>

        <div className="space-x-8 hidden md:flex">
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#contact">Contact</a>
        </div>

      </div>
    </nav>
  );
}