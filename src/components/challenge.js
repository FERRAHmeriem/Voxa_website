"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import cards from "@/data/cards";

function Challenge() {
  return (
    <div className="px-4 sm:px-8 md:px-16 lg:px-24 py-12 sm:py-16 md:py-20 flex-col justify-center items-center w-full">
      {/* Section Title */}
      <h3 className="text-[var(--secondary-color)] text-lg sm:text-xl md:text-2xl font-medium mb-4 sm:mb-6 text-center">
        The Challenge
      </h3>

      {/* Section Heading */}
      <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-[var(--text-dark-color)] mb-8 sm:mb-10 font-semibold text-center leading-snug">
        Why Traditional Customer&nbsp;Support No Longer Works
      </h1>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 p-4 sm:p-6">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            className="group bg-[var(--background-grey-color)] text-[var(--text-dark-color)] rounded-xl p-4 sm:p-6 flex flex-col items-start gap-3 sm:gap-4
                       transition-all duration-300 ease-in-out 
                       hover:bg-[var(--background-dark-color)] hover:text-[var(--text-light-color)]"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            {/* Icon */}
            <div className="rounded-full w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center 
                            bg-black transition-all duration-300 ease-in-out 
                            group-hover:bg-white">
              <Image
                src={card.iconLight}
                alt={card.title}
                width={card.width}
                height={card.height}
                className="block group-hover:hidden"
              />
              <Image
                src={card.iconDark}
                alt={card.title}
                width={card.width}
                height={card.height}
                className="hidden group-hover:block"
              />
            </div>

            {/* Title */}
            <h3 className="font-semibold text-base sm:text-lg md:text-xl">
              {card.title}
            </h3>

            {/* Description */}
            <p className="text-xs sm:text-sm md:text-base text-left leading-relaxed">
              {card.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Challenge;
