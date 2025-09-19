"use client"
import Image from "next/image";
import { motion } from "framer-motion";
import cards from "@/data/cards";

function Challenge() {
  return (
    <div className="px-42 py-20 flex-col justify-center items-center  w-full">
      <h3 className="text-[var(--secondary-color)] text-2xl font-medium mb-6 text-center">
        The Challenge
      </h3>
      <h1 className="text-4xl md:text-6xl text-[var(--text-dark-color)] mb-10 font-semibold text-center">
        Why Traditional Customer Support No Longer Works
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            className="group bg-[var(--background-grey-color)] text-[var(--text-dark-color)] rounded-lg p-6 flex flex-col items-start gap-4
                       transition-all duration-300 ease-in-out 
                       hover:bg-[var(--background-dark-color)] hover:text-[var(--text-light-color)]"
            initial={{ opacity: 0, y: 50 }}      // start slightly down
            whileInView={{ opacity: 1, y: 0 }}   // move up when in view
            viewport={{ once: true, amount: 0.2 }} // trigger when 20% visible
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="rounded-full w-12 h-12 flex items-center justify-center 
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

            <h3 className="font-semibold text-lg">{card.title}</h3>
            <p className="text-sm text-left">{card.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Challenge;
