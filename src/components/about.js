import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="w-full bg-[var(--background-dark-color)] px-6 md:px-20 py-20 flex flex-col-reverse md:flex-row items-center gap-12"
    >
      {/* Text Content */}
      <div className="flex-1 flex flex-col gap-6 text-center md:text-left">
        <h2 className="text-[var(--secondary-color)] font-semibold text-lg">
          About Us
        </h2>
        <h1 className="text-4xl md:text-6xl font-semibold text-[var(--text-light-color)]">
          The Team Behind the Voices
        </h1>
        <p className="text-base md:text-lg text-[var(--text-light-color)] leading-relaxed">
          We are a passionate team of innovators who believe that conversations
          should be simple, natural, and effortless. Our mission is to help
          businesses create meaningful customer experiences with AI-powered
          voice agents that work around the clock.
        </p>
      </div>

      {/* Image */}
      <div className="flex-1 flex justify-center">
        <Image
          src="/aboutus.svg"
          alt="Illustration of team collaboration"
          width={500}
          height={500}
          className="rounded-2xl object-contain"
          priority
        />
      </div>
    </section>
  );
}
