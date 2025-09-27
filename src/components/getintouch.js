"use client";
import Image from "next/image";
import Link from "next/link";

export default function Getintouch() {
  return (
    <section className="w-full py-16 sm:py-20 lg:py-28 px-6 sm:px-12 lg:px-20 flex justify-center items-center">
      <div className="relative w-full max-w-6xl overflow-hidden rounded-2xl shadow-xl">
        {/* Background Image */}
        <Image
          src="/getintouch.svg"
          alt="Get in touch illustration"
          width={1200}
          height={700}
          className="object-cover w-full h-[350px] sm:h-[450px] lg:h-[550px]"
          priority
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />

        {/* Overlay Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-8">
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white leading-snug max-w-3xl">
            Enough talk, let’s get{" "}
            <span className="relative inline-block px-3 py-1">
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-gray-500 to-gray-700 rounded-lg blur-md opacity-75 animate-pulse"></span>
              <span className="relative text-white">to work</span>
            </span>
          </h1>

          <Link
            href="/contact"
            className="mt-10 bg-white/90 backdrop-blur-md text-gray-900 
                       text-sm sm:text-base lg:text-lg px-6 sm:px-10 py-3 sm:py-4 
                       rounded-full font-semibold shadow-lg 
                       hover:scale-105 hover:shadow-2xl transition-all duration-300"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </section>
  );
}
