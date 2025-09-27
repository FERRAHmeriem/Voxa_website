import Navbar from "@/components/navbar";
import Image from "next/image";

export default function ContactSection() {
  return (
    <section className="bg-white">
      {/* Navbar */}
      <Navbar />

      {/* Contact Content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 py-12 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left Content */}
        <div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Let’s talk
          </h2>
          <p className="text-gray-600 mb-8 text-base sm:text-lg">
            We collaborate with thousands of creators, entrepreneurs and complete
            legends.
          </p>

          {/* Contact Details */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center bg-[var(--background-dark-color)] p-2 rounded-full">
                <Image
                  src="/lightemail.svg"
                  alt="email"
                  width={16}
                  height={16}
                />
              </div>
              <div>
                <p className="font-semibold">Our email</p>
                <p className="text-sm text-gray-700">info@voxa.dz</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center bg-[var(--background-dark-color)] p-2 rounded-full">
                <Image
                  src="/lightphone.svg"
                  alt="phone"
                  width={16}
                  height={16}
                />
              </div>
              <div>
                <p className="font-semibold">Call us</p>
                <p className="text-sm text-gray-700">+213 666 66 66 66</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center bg-[var(--background-dark-color)] p-2 rounded-full">
                <Image src="/pin.svg" alt="location" width={16} height={16} />
              </div>
              <div>
                <p className="font-semibold">Find us</p>
                <a
                  href="https://maps.app.goo.gl/BkEMha72wUZcYk7N6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-700 underline"
                >
                  Open Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6 mt-8 text-gray-700">
            <a href="https://www.facebook.com" target="_blank">
              <Image
                src="/darkfacebook.svg"
                alt="facebook"
                width={22}
                height={22}
              />
            </a>
            <a href="https://www.instagram.com" target="_blank">
              <Image
                src="/darkinsta.svg"
                alt="instagram"
                width={26}
                height={26}
              />
            </a>
            <a href="https://www.linkedin.com" target="_blank">
              <Image
                src="/darklinkedin.svg"
                alt="linkedin"
                width={26}
                height={26}
              />
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-[var(--background-light-color)] p-6 sm:p-8 rounded-lg shadow-md">
          <form className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First name"
                className="p-3 rounded-md border border-gray-300 w-full focus:border-[var(--background-dark-color)] focus:outline-none"
              />
              <input
                type="text"
                placeholder="Last name"
                className="p-3 rounded-md border border-gray-300 w-full focus:border-[var(--background-dark-color)] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="email"
                placeholder="Email"
                className="p-3 rounded-md border border-gray-300 w-full focus:border-[var(--background-dark-color)] focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Phone"
                className="p-3 rounded-md border border-gray-300 w-full focus:border-[var(--background-dark-color)] focus:outline-none"
              />
            </div>

            <textarea
              placeholder="Message"
              rows={4}
              className="w-full p-3 rounded-md border border-gray-300 focus:border-[var(--background-dark-color)] focus:outline-none"
            />

            <button
              type="submit"
              className="w-full bg-[var(--background-dark-color)] text-white px-6 py-3 rounded-md hover:bg-gray-800 transition"
            >
              Submit Now
            </button>
          </form>
        </div>
      </div>

      {/* Google Map */}
      <div className="mt-12 px-6 sm:px-10 lg:px-20">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3239.659446172818!2d-0.6343555850702608!3d35.20720908031148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd7e8bc47f5b6c1d%3A0x418bece274235a0b!2sSidi%20Bel%20Abb%C3%A8s!5e0!3m2!1sfr!2sdz!4v1694984378820!5m2!1sfr!2sdz"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="rounded-lg w-full"
        ></iframe>
      </div>
    </section>
  );
}
