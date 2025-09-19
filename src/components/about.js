 import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="w-full bg-[var(--background-dark-color)]  px-42 py-20 flex flex-col md:flex-row items-center gap-12">
      <div className="flex-1">
        <Image
          src="/aboutus.svg" 
          alt="Team collaboration"
          width={500}
          height={500}
          className="rounded-2xl object-fit"
        />
      </div>

      <div className="flex-1 flex flex-col gap-6">
        <h2 className="text-[var(--secondary-color)] font-semibold font-xl">About us</h2>
        <h1 className="text-6xl font-semibold text-[var(--text-light-color)] ">
          The Team Behind the Voices
        </h1>
        <p className="text-lg text-[var(--text-light-color)]">
          We are a passionate team of innovators who believe that conversations
          should be simple, natural, and effortless. Our mission is to help
          businesses create meaningful customer experiences with AI-powered
          voice agents that work around the clock.
        </p>
      </div>
    </section>
  );
}
