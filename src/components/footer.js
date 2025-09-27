import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="z-10 bg-[var(--background-dark-color)] text-[var(--text-light-color)] px-6 md:px-20 py-12">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row items-start justify-between border-b border-gray-700 pb-10 gap-10">
        {/* Logo + Description */}
        <div className="max-w-xs">
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-[var(--background-light-color)] rounded-full flex items-center justify-center">
              <Image
                src="/darkLogo.png"
                alt="Voxa company logo"
                width={50}
                height={50}
                className="object-contain"
              />
            </div>
            <span className="text-2xl font-semibold">Voxa</span>
          </div>
          <p className="text-sm text-gray-400">
            We create AI-powered voice agents that make conversations seamless
            and human-like.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap md:flex-nowrap items-start gap-12 md:gap-20">
          <div>
            <h4 className="font-semibold mb-4">Pages</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/faqs">FAQs</Link></li>
              <li><Link href="/#agent">Our Agents</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Solutions</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/agents/hotel">Hotel Reservation Agent</Link></li>
              <li><Link href="/agents/company">Company Information Agent</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-8 text-sm text-gray-400 gap-6">
        <p>© {new Date().getFullYear()} Voxa. All rights reserved.</p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <p>+213 666 66 66 66</p>
          <p>119 Sidi Bel Abbes, Algeria</p>
        </div>

        {/* Social Media */}
        <div className="flex gap-3">
          <Link
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[var(--background-light-color)] w-10 h-10 p-2 rounded-full hover:scale-105 transition-transform flex items-center justify-center"
          >
            <Image
              src="/darkfacebook.svg"
              alt="Facebook icon"
              width={18}
              height={18}
              className="object-contain"
            />
          </Link>

          <Link
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[var(--background-light-color)] w-10 h-10 rounded-full hover:scale-105 transition-transform flex items-center justify-center"
          >
            <Image
              src="/darkinsta.svg"
              alt="Instagram icon"
              width={20}
              height={20}
              className="object-contain"
            />
          </Link>

          <Link
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[var(--background-light-color)] w-10 h-10 p-2 rounded-full hover:scale-105 transition-transform flex items-center justify-center"
          >
            <Image
              src="/darklinkedin.svg"
              alt="LinkedIn icon"
              width={22}
              height={22}
              className="object-contain"
            />
          </Link>
        </div>
      </div>
    </footer>
  );
}
