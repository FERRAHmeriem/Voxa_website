import Image from "next/image";
import Link from "next/link";
export default function Navbar() {
  return (
    <nav className="flex items-center justify-between w-full py-4 ">
          <div className="flex items-center gap-2">
            <Image src="/darkLogo.png" alt="Voxaa logo" width={70} height={70} />
            <h2 className="text-lg md:text-3xl text-[var(--text-dark-color)] font-bold">Voxa</h2>
          </div>
    
          <div className="hidden md:flex items-center gap-8 text-[var(--text-dark-color)] text-lg md:text-xl font-medium">
            <Link href="/">Home</Link>
            <Link href="#about">About</Link>
            <Link href="/faqs">FAQs</Link>
            <Link href="/contact">Contact Us</Link>
          </div>
    
          <Link href="/contact" className="bg-[var(--background-dark-color)] rounded-full px-4 py-2 cursor-pointer hover:scale-101 transition-all duration-300 text-[var(--text-light-color)] text-xl">
            Get in touch
          </Link>
        </nav>
  )
}
