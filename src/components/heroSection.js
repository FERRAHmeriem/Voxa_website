"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import LightButton from "./lightButton";

export default function HeroSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full h-screen relative overflow-hidden">
      {/* Background hero image */}
      <Image
        src="/heroImage.svg"
        alt="hero section"
        fill
        className="object-cover"
        priority
      />

      {/* Decorative circles with animation */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[500px] md:w-[650px] lg:w-[750px]"
      >
        <Image
          src="/circles.svg"
          alt="decorative circles"
          width={750}
          height={750}
          className="w-full h-full animate-beat"
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 z-10 px-4 sm:px-8 md:px-16 flex flex-col">
        {/* Navbar */}
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-center justify-between w-full py-4 md:py-6"
        >
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Image src="/lightLogo.png" alt="Voxaa logo" width={50} height={50} />
            <h2 className="text-xl sm:text-2xl md:text-3xl text-[var(--text-light-color)] font-bold">
              Voxa
            </h2>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8 text-[var(--text-light-color)] text-base lg:text-xl font-medium">
            <Link href="/">Home</Link>
            <Link href="#about">About</Link>
            <Link href="/faqs">FAQs</Link>
            <Link href="/contact">Contact Us</Link>
          </div>

          {/* Button */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="bg-[var(--background-light-color)] rounded-full px-4 py-2 lg:px-6 lg:py-3 cursor-pointer hover:scale-105 transition-all duration-300 text-[var(--text-dark-color)] text-sm sm:text-base lg:text-xl"
            >
              Get in touch
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-[var(--text-light-color)]"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              // X icon
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              // Menu icon
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </motion.nav>

        {/* Mobile menu dropdown */}
        {isOpen && (
          <div className="md:hidden flex flex-col items-center gap-4 bg-[rgba(0,0,0,0.7)] py-6 mt-2 rounded-xl text-[var(--text-light-color)]">
            <Link href="/" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link href="#about" onClick={() => setIsOpen(false)}>
              About
            </Link>
            <Link href="/faqs" onClick={() => setIsOpen(false)}>
              FAQs
            </Link>
            <Link href="/contact" onClick={() => setIsOpen(false)}>
              Contact Us
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="bg-[var(--background-light-color)] rounded-full px-6 py-2 text-[var(--text-dark-color)]"
            >
              Get in touch
            </Link>
          </div>
        )}

        {/* Hero content */}
        <div className="flex-1 flex flex-col justify-center items-center text-center px-2">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl text-[var(--text-light-color)] mb-4 font-semibold leading-snug"
          >
            Ready to take your
            <span className="text-[var(--secondary-color)] block">
              Customer Experience
            </span>
            to the next level?
          </motion.h1>

          <motion.p
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="text-sm sm:text-base md:text-lg lg:text-xl text-[var(--text-light-color)] mb-8 max-w-xl sm:max-w-2xl"
          >
            With our AI-powered voice agents, your business never sleeps. We make every
            interaction fast, natural, and effortless.
          </motion.p>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          >
            <LightButton text="Discover Our Agents" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
