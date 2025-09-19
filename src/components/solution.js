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
      className="h-screen px-42 py-18 flex gap-16 items-center w-full bg-[var(--background-dark-color)]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div
        className="flex-[3]"
        variants={itemVariants}
      >
        <h3 className="text-[var(--secondary-color)] text-2xl font-medium mb-6">
          The Solution
        </h3>
        <h1 className="text-4xl md:text-6xl text-[var(--text-light-color)] mb-10 font-semibold">
          Smarter Conversations. Better Customer Experiences.
        </h1>
        <p className="text-lg text-[var(--text-light-color)] mb-8">
          Say goodbye to missed calls, endless wait times, and repetitive questions. Our AI-powered voice agents handle customer requests instantly, and support your business 24/7.
        </p>

        {/* Feature list with staggered smooth fade-in */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.15 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="flex items-start gap-3"
              variants={itemVariants}
            >
              <div className="flex-shrink-0">
                <Image src="/check.svg" alt="check" width={18} height={18} />
              </div>
              <p className="text-sm text-left leading-relaxed text-[var(--text-light-color)]">
                {feature}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Center Image + Stats Section */}
      <motion.div
        className="relative flex flex-[2]"
        variants={itemVariants}
        animate={floatAnimation}
      >
        <div className="absolute top-10 right-0 translate-x-1/2 -translate-y-1/2">
          <LightButton text="Start your Free Trial" />
        </div>
        <div>
          <Image src="/solution1.svg" alt="solution" width={300} height={400} />
          <div className="text-[var(--text-light-color)] p-8 flex items-center justify-center gap-12">
            <motion.div
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
            >
              <h2 className="text-4xl font-bold">100</h2>
              <p className="text-sm mt-2">Smarter calls handled effortlessly per month</p>
            </motion.div>

            <div className="w-px bg-gray-600 h-16" />

            <motion.div
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 , ease: "easeOut" }}
            >
              <h2 className="text-4xl font-bold">2+</h2>
              <p className="text-sm mt-2">Project Complete</p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Right Image */}
      <motion.div
        className="flex h-full flex-[1] items-end justify-end"
        variants={itemVariants}
        animate={floatAnimation}
      >
        <Image src="/solution2.svg" alt="solution" width={250} height={300} />
      </motion.div>
    </motion.div>
  );
}

export default Solution;
