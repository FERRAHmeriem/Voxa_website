"use client";
import Image from "next/image";
import Navbar from "@/components/navbar";
import agents from "@/data/agents";
import { motion } from "framer-motion";
import { useParams } from "next/navigation";
export default function Agents() {
  const params = useParams();
  const agent = agents.find((a) => a.id === params.id);

  return (
    <div className="px-42">
      <Navbar />

      <motion.div
        className="relative mb-20"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Image
          src={agent.image}
          alt="company"
          width={1920}
          height={1080}
          className="w-full h-[500px] object-cover rounded-lg"
        />
        <motion.div
          className="absolute bottom-[-10px]  translate-x-1/2 translate-y-1/2 flex align-center justify-center gap-6"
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
              className="text-left text-[var(--text-light-color)] bg-[var(--background-dark-color)] rounded-sm py-2 px-4"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <h4 className="font-semibold text-lg mb-2">{item.label}: </h4>
              <p className="text-sm">{item.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <div className="py-20 flex flex-col gap-20 text-[var(--text-dark-color)]">
        {[
          { title: "The challenge:", text: agent.challenge },
          { title: "The Solution:", text: agent.solution },
          { title: "The Result:", text: agent.result },
        ].map((section, i) => (
          <motion.div
            key={i}
            className="flex flex-col gap-6"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.2 }}
          >
            <h3 className="font-semibold text-xl mb-4">{section.title}</h3>
            <p className="text-lg">{section.text}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="w-full py-20 flex align-center justify-center"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="relative">
          <Image
            src="/getintouch.svg"
            alt="Get in touch"
            width={1000}
            height={600}
            className="rounded-lg"
          />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
            <h1 className="text-3xl font-semibold text-[var(--text-light-color)] mb-4">
              Want to see it in action? Try our voice agent now.
            </h1>
            <motion.a
              href={agent.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[var(--background-light-color)] text-[var(--agent-button-color)] px-6 py-3 rounded-full shadow-lg cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              Test in live
            </motion.a>
          </div>
        </div>
      </motion.div>

      <motion.a
        href={agent.url}
        target="_blank"
        rel="noopener noreferrer"
        className="z-0 fixed bottom-6 right-6 text-[var(--text-light-color)] bg-[var(--agent-button-color)] px-6 py-3 rounded-full shadow-lg cursor-pointer"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        whileHover={{ scale: 1.2 }}
      >
        Test in live
      </motion.a>
    </div>
  );
}
