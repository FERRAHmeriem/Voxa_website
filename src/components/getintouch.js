import Image from "next/image";

export default function Getintouch() {
  return (
    <div className="w-full py-20 px-42 flex align-center justify-center">
        <div className="relative">
            <Image src="/getintouch.svg" alt="Get in touch" width={1000} height={600} className="rounded-lg" />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                <h1 className="text-3xl font-semibold text-[var(--text-light-color)] mb-4">Enough talk, let’s get to work</h1>
                <button className="bg-[var(--background-light-color)] text-[var(--text-dark-color)] text-lg p-2 rounded-full cursor-pointer hover:scale-101 transition-all duration-300" href="/contact">Get in touch</button>
            </div>
        </div>
    </div>
  )
}
