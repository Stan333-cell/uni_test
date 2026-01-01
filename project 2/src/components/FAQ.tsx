import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, MessageCircle } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: "Do you handle zoning and regulatory compliance?",
    answer: "Absolutely. Dental office design requires specific compliance with ADA, state dental board regulations, and local building codes. Our team stays current with all requirements and ensures every design meets or exceeds standards.",
  },
  {
    question: "How long does a typical project take?",
    answer: "Most dental office projects take 3-6 months from initial consultation through completion, depending on scope and size. We provide a detailed timeline during the consultation phase and maintain strict project management.",
  },
  {
    question: "What if I'm working with a limited budget?",
    answer: "We work with practices of all sizes. During consultation, we understand your budget constraints and deliver maximum impact within your parameters. We prioritize spending on areas that affect patient experience and clinical efficiency.",
  },
  {
    question: "Can you work with my existing contractors?",
    answer: "Yes. We collaborate seamlessly with your preferred vendors. However, we can also manage the entire process, leveraging our relationships for better pricing and quality assurance.",
  },
  {
    question: "Do you offer design visualization before construction?",
    answer: "3D renderings and virtual walkthroughs are standard in our process. You'll see exactly how your space will look before any construction begins, allowing for adjustments and peace of mind.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0); // First one open by default for engagement

  return (
    <section className="bg-white py-24 sm:py-32" id="faq" itemScope itemType="https://schema.org/FAQPage">
      <div className="max-w-4xl mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-bold tracking-widest uppercase text-xs mb-3 block">
            Common Questions
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-dark mb-4 tracking-tight">
            Design & Process FAQ
          </h2>
          <p className="text-lg text-dark/70 font-light">
            Everything you need to know about building your dream practice.
          </p>
        </motion.div>

        {/* Accordion Stack */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
              className={`border transition-colors duration-300 ${
                activeIndex === index 
                  ? 'border-primary/20 bg-surface' 
                  : 'border-gray-100 bg-white hover:border-primary/30'
              }`}
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full py-6 px-6 sm:px-8 flex items-center justify-between gap-6 text-left group"
                aria-expanded={activeIndex === index}
              >
                <h3 
                  className={`font-heading font-bold text-lg transition-colors duration-300 ${
                    activeIndex === index ? 'text-primary' : 'text-dark group-hover:text-primary'
                  }`}
                  itemProp="name"
                >
                  {faq.question}
                </h3>
                
                {/* Architectural Icon Switcher */}
                <div className={`flex-shrink-0 text-primary transition-transform duration-300 ${activeIndex === index ? 'rotate-180' : ''}`}>
                  {activeIndex === index ? (
                    <Minus size={20} strokeWidth={2} />
                  ) : (
                    <Plus size={20} strokeWidth={2} />
                  )}
                </div>
              </button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                    itemScope
                    itemProp="acceptedAnswer"
                    itemType="https://schema.org/Answer"
                  >
                    <div className="px-6 sm:px-8 pb-8 text-dark/70 leading-relaxed font-light">
                      <p itemProp="text">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-20"
        >
          <div className="inline-flex flex-col items-center">
            <p className="text-lg text-dark/70 mb-6 font-light">
              Have a specific question about your floor plan?
            </p>
            <a 
              href="#contact" 
              className="group bg-primary text-white px-10 py-5 rounded-none font-bold uppercase text-xs tracking-widest hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-2"
            >
              <MessageCircle size={18} />
              Ask George Directly
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}