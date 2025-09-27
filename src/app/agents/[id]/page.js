"use client";
import Image from "next/image";
import Navbar from "@/components/navbar";
import agents from "@/data/agents";
import { motion } from "framer-motion";
import { useParams } from "next/navigation";

export default function Agents() {
  const params = useParams();
  const agent = agents.find((a) => a.id === params.id);

  if (!agent) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-xl font-semibold text-gray-600">Agent not found</p>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-10 lg:px-20">
      <Navbar />

      {/* Hero Section */}
      <motion.div
        className="relative mb-16 md:mb-20"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Image
          src={agent.image}
          alt={agent.client}
          width={1920}
          height={1080}
          className="w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[500px] object-cover rounded-lg"
        />

        {/* Info Cards */}
        <motion.div
          className="absolute left-1/2 bottom-[-40px] -translate-x-1/2 flex flex-wrap gap-4 md:gap-6 justify-center w-full max-w-[90%]"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { staggerChildren: 0.2 },
            },
          }}
        >
          {[
            { label: "Client", value: agent.client },
            { label: "Date", value: agent.date },
            { label: "Location", value: agent.location },
            { label: "Voice Language", value: agent.language },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="flex-1 min-w-[140px] text-center md:text-left text-[var(--text-light-color)] bg-[var(--background-dark-color)] rounded-md py-3 px-4 shadow-md"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <h4 className="font-semibold text-sm md:text-base mb-1">
                {item.label}:
              </h4>
              <p className="text-xs md:text-sm">{item.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Content Sections */}
      <div className="py-16 md:py-20 flex flex-col gap-12 md:gap-20 text-[var(--text-dark-color)]">
        {[
          { title: "The Challenge", text: agent.challenge },
          { title: "The Solution", text: agent.solution },
          { title: "The Result", text: agent.result },
        ].map((section, i) => (
          <motion.div
            key={i}
            className="flex flex-col gap-4 md:gap-6"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.2 }}
          >
            <h3 className="font-semibold text-lg md:text-xl mb-2">
              {section.title}:
            </h3>
            <p className="text-base md:text-lg leading-relaxed">{section.text}</p>
          </motion.div>
        ))}
      </div>

      {/* CTA Section */}
      <motion.div
        className="w-full py-16 md:py-20 flex justify-center"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="relative w-full max-w-5xl">
          <Image
            src="/getintouch.svg"
            alt="Get in touch"
            width={1000}
            height={600}
            className="w-full rounded-lg"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[var(--text-light-color)] mb-4">
              Want to see it in action? Try our voice agent now.
            </h1>
            <motion.a
              href={agent.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[var(--background-light-color)] text-[var(--agent-button-color)] px-6 py-3 rounded-full shadow-lg cursor-pointer text-sm sm:text-base"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              Test Live
            </motion.a>
          </div>
        </div>
      </motion.div>

      {/* Floating CTA Button */}
      <motion.a
        href={agent.url}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 text-[var(--text-light-color)] bg-[var(--agent-button-color)] px-5 py-3 rounded-full shadow-lg cursor-pointer text-sm sm:text-base"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        whileHover={{ scale: 1.2 }}
      >
        Test Live
      </motion.a>
    </div>
  );
}
