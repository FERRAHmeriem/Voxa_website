"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import DarkButton from "./darkButton";

function Card({ id, src, title, link }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="relative rounded-lg overflow-hidden cursor-pointer group flex flex-col"
    >
      <div className="relative w-full">
        <Image
          src={src}
          alt={`${title} illustration`}
          width={450}
          height={300}
          className="rounded-lg transition-transform duration-500"
        />

        {/* Overlay on hover */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 rounded-lg bg-black/50 flex items-center justify-center"
        >
          <Link
            href={`/agents/${id}`}
            className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg"
          >
            <span className="text-black text-2xl">↗</span>
          </Link>
        </motion.div>
      </div>

      <h2 className="text-xl text-[var(--text-dark-color)] font-semibold mt-2">
        {title}
      </h2>
    </motion.div>
  );
}

function Agents() {
  return (
    <div
      id="agent"
      className="px-6 md:px-20 py-20 flex flex-col justify-center items-center w-full"
    >
      <h1 className="text-4xl md:text-6xl text-[var(--text-dark-color)] mb-16 font-semibold text-center">
        Our Agents
      </h1>

      <div className="flex flex-col md:flex-row items-center justify-center gap-16">
        {/* First Card */}
        <Card
          id="company"
          src="/company.jpg"
          title="Company Information Agent"
          link="/agents/company"
        />

        {/* Right side with button + another card */}
        <div className="flex flex-col items-center md:items-end justify-start gap-12">
          <DarkButton text="Start your Free Trial" />
          <Card
            id="hotel"
            src="/hotel.jpg"
            title="Hotel Reservation Agent"
            link="/agents/hotel"
          />
        </div>
      </div>
    </div>
  );
}

export default Agents;
