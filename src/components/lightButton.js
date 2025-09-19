import Image from "next/image";
import Link from "next/link";

export default function LightButton({ text }) {
  // pick the link dynamically
  const href = text === "Start your Free Trial" ? "/contact" : "#agent";

  return (
    <Link
      href={href}
      className="w-fit flex items-center justify-center gap-3 bg-[var(--background-light-color)] rounded-full px-2 py-1 cursor-pointer hover:gap-5 transition-all duration-300"
    >
      <div className="bg-[var(--background-dark-color)] w-6 h-6 rounded-full flex items-center justify-center">
        <Image src="/lightArrow.svg" alt="light button" width={7} height={7} />
      </div>
      <p className="text-[var(--text-dark-color)] text-lg">{text}</p>
    </Link>
  );
}

