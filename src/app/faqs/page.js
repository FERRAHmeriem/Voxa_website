import Navbar from '@/components/navbar';
import  faqs  from "@/data/faqs";
export default function page() {
  return (
    <section className="bg-white px-42 pb-12 md:pb-20">
          <Navbar/>
          <div>
            <h3 className="text-center text-[var(--secondary-color)] text-xl font-medium mb-2">
            FAQs
            </h3>
            <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <details
            key={index}
            className="group border rounded-xl shadow-sm"
          >
            <summary className="cursor-pointer p-4 font-semibold flex justify-between items-center">
              {faq.question}
              <span className="ml-2 text-xl group-open:rotate-45 transition-transform">+</span>
            </summary>
            <div className="px-4 pb-4 text-gray-600">{faq.answer}</div>
          </details>
        ))}
      </div>
          </div>
        </section>
  )
}


