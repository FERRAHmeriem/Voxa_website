"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import steps from "@/data/steps";


export default function Services() {
  return (
    <section className="w-full py-20 px-42 flex flex-col items-center ">
      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
        className="text-[var(--secondary-color)] text-2xl font-medium mb-4 text-center"
      >
        How It Works
      </motion.h3>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        viewport={{ once: true }}
        className="text-4xl md:text-6xl text-[var(--text-dark-color)] font-semibold text-center mb-24"
      >
        Seamless Service in Just Four Steps
      </motion.h1>

      <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8 w-full max-w-6xl">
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
              scale: 1.08,
              y: -5,
              transition: { type: "spring", stiffness: 300, damping: 15 },
            }}
            className="relative bg-[var(--background-light-color)] rounded-xl p-6 flex flex-col items-center text-left shadow-lg hover:shadow-xl transition-all"
          >
            {/* Icon */}
            <div className="absolute top-0 left-1 -translate-y-1/2 flex items-center justify-center gap-4">
            <div className="w-14 h-14 flex items-center justify-center  rounded-full bg-[var(--background-dark-color)]"> <Image src={step.icon} alt={step.title} width={step.width} height={step.height} /></div>
              <h3 className="text-lg md:text-xl font-semibold ">
              {step.title}
              </h3>
            </div>
            

            {/* Description */}
            <p className="text-gray-600 text-lg  mt-4">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

