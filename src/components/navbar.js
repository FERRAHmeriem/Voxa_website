"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full py-4 px-6 md:px-12 bg-white shadow-sm relative z-50">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image src="/darkLogo.png" alt="Voxaa logo" width={50} height={50} />
          <h2 className="text-lg md:text-2xl text-[var(--text-dark-color)] font-bold">
            Voxa
          </h2>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-[var(--text-dark-color)] text-lg font-medium">
          <Link href="/">Home</Link>
          <Link href="#about">About</Link>
          <Link href="/faqs">FAQs</Link>
          <Link href="/contact">Contact Us</Link>
        </div>

        {/* CTA Button (desktop only) */}
        <Link
          href="/contact"
          className="hidden md:block bg-[var(--background-dark-color)] rounded-full px-4 py-2 cursor-pointer hover:scale-105 transition-transform duration-300 text-[var(--text-light-color)] text-lg"
        >
          Get in touch
        </Link>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1"
        >
          <span
            className={`block w-6 h-0.5 bg-[var(--text-dark-color)] transition-transform duration-300 ${
              isOpen ? "rotate-45 translate-y-1.5" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[var(--text-dark-color)] transition-opacity duration-300 ${
              isOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[var(--text-dark-color)] transition-transform duration-300 ${
              isOpen ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 bg-white shadow-md rounded-lg p-6 text-center text-[var(--text-dark-color)] font-medium">
          <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="#about" onClick={() => setIsOpen(false)}>About</Link>
          <Link href="/faqs" onClick={() => setIsOpen(false)}>FAQs</Link>
          <Link href="/contact" onClick={() => setIsOpen(false)}>Contact Us</Link>
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="bg-[var(--background-dark-color)] rounded-full px-4 py-2 text-[var(--text-light-color)]"
          >
            Get in touch
          </Link>
        </div>
      )}
    </nav>
  );
}
