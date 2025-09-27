"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import steps from "@/data/steps";

export default function Services() {
  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-20 flex flex-col items-center">
      {/* Subtitle */}
      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
        className="text-[var(--secondary-color)] text-lg sm:text-xl md:text-2xl font-medium mb-3 sm:mb-4 text-center"
      >
        How It Works
      </motion.h3>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        viewport={{ once: true }}
        className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-[var(--text-dark-color)] font-semibold text-center mb-12 sm:mb-16 md:mb-20 leading-snug"
      >
        Seamless Service in Just Four Steps
      </motion.h1>

      {/* Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 w-full max-w-6xl">
        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.4,
              delay: idx * 0.15,
              ease: "easeOut",
            }}
            viewport={{ once: true }}
            whileHover={{
              scale: 1.05,
              y: -5,
              transition: { type: "spring", stiffness: 300, damping: 15 },
            }}
            className="bg-[var(--background-light-color)] rounded-xl p-6 sm:p-8 flex flex-col items-center text-center shadow-md hover:shadow-xl transition-all"
          >
            {/* Icon */}
            <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-full bg-[var(--background-dark-color)] mb-4">
              <Image
                src={step.icon}
                alt={step.title}
                width={step.width}
                height={step.height}
              />
            </div>

            {/* Title */}
            <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-2">
              {step.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
