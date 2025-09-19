"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import LightButton from "./lightButton";

export default function HeroSection() {
  return (
    <div className="w-full h-screen relative overflow-hidden">
      {/* Background hero image */}
      <Image
        src="/heroImage.svg"
        alt="hero section"
        width={1440}
        height={1024}
        className="w-full h-full object-cover"
        priority
      />

      {/* Decorative circles with animation */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <Image
          src="/circles.svg"
          alt="decorative circles"
          width={750}
          height={750}
          className="animate-beat"
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 z-10 px-8 md:px-16 flex flex-col">
        {/* Navbar */}
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-center justify-between w-full py-6"
        >
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Image src="/lightLogo.png" alt="Voxaa logo" width={70} height={70} />
            <h2 className="text-lg md:text-3xl text-[var(--text-light-color)] font-bold">Voxa</h2>
          </div>

          {/* Links */}
          <div className="hidden md:flex items-center gap-8 text-[var(--text-light-color)] text-lg md:text-xl font-medium">
            <Link href="/">Home</Link>
            <Link href="#about">About</Link>
            <Link href="/faqs">FAQs</Link>
            <Link href="/contact">Contact Us</Link>
          </div>

          {/* Button */}
          <Link
            href="/contact"
            className="bg-[var(--background-light-color)] rounded-full px-4 py-2 cursor-pointer hover:scale-105 transition-all duration-300 text-[var(--text-dark-color)] text-xl"
          >
            Get in touch
          </Link>
        </motion.nav>

        {/* Hero content */}
        <div className="flex-1 flex flex-col justify-center items-center text-center">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-4xl md:text-7xl text-[var(--text-light-color)] mb-4 font-semibold"
          >
            Ready to take your
            <span className="text-[var(--secondary-color)] block">Customer Experience</span>
            to the next level?
          </motion.h1>

          <motion.p
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="text-lg md:text-xl text-[var(--text-light-color)] mb-8 max-w-2xl"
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
