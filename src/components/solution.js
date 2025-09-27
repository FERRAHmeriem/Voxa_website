"use client";
import Image from "next/image";
import LightButton from "./lightButton";
import { motion } from "framer-motion";
import features from "@/data/features";

function Solution() {
  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 1.2, ease: "easeOut" },
    },
  };

  const floatAnimation = {
    y: [0, -8, 0],
    scale: [1, 1.02, 1],
    transition: {
      duration: 4,
      repeat: Infinity,
      repeatType: "loop",
      ease: "easeInOut",
    },
  };

  return (
    <motion.div
      className="px-4 sm:px-8 md:px-12 lg:px-20 xl:px-32 py-12 sm:py-16 md:py-20 flex flex-col lg:flex-row gap-12 lg:gap-16 items-center w-full bg-[var(--background-dark-color)]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {/* Left Content */}
      <motion.div className="flex-[3]" variants={itemVariants}>
        <h3 className="text-[var(--secondary-color)] text-lg sm:text-xl md:text-2xl font-medium mb-4 sm:mb-6">
          The Solution
        </h3>
        <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-[var(--text-light-color)] mb-6 sm:mb-10 font-semibold leading-snug">
          Smarter Conversations. Better Customer Experiences.
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-[var(--text-light-color)] mb-6 sm:mb-8">
          Say goodbye to missed calls, endless wait times, and repetitive
          questions. Our AI-powered voice agents handle customer requests
          instantly, and support your business 24/7.
        </p>

        {/* Features */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 sm:gap-y-4 gap-x-8"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.15 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="flex items-start gap-2 sm:gap-3"
              variants={itemVariants}
            >
              <div className="flex-shrink-0 mt-1">
                <Image src="/check.svg" alt="check" width={18} height={18} />
              </div>
              <p className="text-xs sm:text-sm md:text-base leading-relaxed text-[var(--text-light-color)]">
                {feature}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Center Image + Stats */}
      <motion.div
        className="relative flex flex-[2] justify-center"
        variants={itemVariants}
        animate={floatAnimation}
      >
        <div className="absolute -top-6 right-0 sm:top-0 sm:-right-6">
          <LightButton text="Start your Free Trial" />
        </div>
        <div className="flex flex-col items-center">
          <Image
            src="/solution1.svg"
            alt="solution"
            width={260}
            height={340}
            className="w-48 sm:w-60 md:w-72 lg:w-80 h-auto"
          />
          <div className="text-[var(--text-light-color)] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12">
            <motion.div
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">100</h2>
              <p className="text-xs sm:text-sm md:text-base mt-2">
                Smarter calls handled effortlessly per month
              </p>
            </motion.div>

            <div className="hidden sm:block w-px bg-gray-600 h-12 sm:h-16" />

            <motion.div
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">2+</h2>
              <p className="text-xs sm:text-sm md:text-base mt-2">
                Project Complete
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Right Image */}
      <motion.div
        className="hidden lg:flex h-full flex-[1] items-end justify-end"
        variants={itemVariants}
        animate={floatAnimation}
      >
        <Image
          src="/solution2.svg"
          alt="solution"
          width={220}
          height={280}
          className="w-40 md:w-52 lg:w-60 h-auto"
        />
      </motion.div>
    </motion.div>
  );
}

export default Solution;
