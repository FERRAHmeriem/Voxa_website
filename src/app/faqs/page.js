import Navbar from "@/components/navbar";
import faqs from "@/data/faqs";

export default function Page() {
  return (
    <section className="bg-white min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* FAQs Content */}
      <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-20 py-12 md:py-20">
        {/* Header */}
        <div className="text-center mb-10">
          <h3 className="text-[var(--secondary-color)] text-lg sm:text-xl font-medium mb-2">
            FAQs
          </h3>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group border rounded-xl shadow-sm bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <summary className="cursor-pointer p-4 font-semibold flex justify-between items-center text-gray-800">
                <span>{faq.question}</span>
                <span className="ml-2 text-xl text-[var(--secondary-color)] group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <div className="px-4 pb-4 text-gray-600 leading-relaxed">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
