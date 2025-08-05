"use client"
import { useState } from 'react';

const faqData = [
  {
    question: 'What is Webflow and why is it the best website builder?',
    answer:
      'Vitae congue eu consequat ac felis placerat vestibulum lectus mauris ultrices. Cursus sit amet dictum sit amet justo donec enim diam porttitor lacus luctus accumsan tortor posuere.',
  },
  {
    question: 'What is your favorite template from BRIX Templates?',
    answer: '',
  },
  {
    question: 'How do you clone a template from the Showcase?',
    answer: '',
  },
  {
    question: 'Why is BRIX Templates the best Webflow agency?',
    answer: '',
  },
  {
    question: 'When was Webflow officially launched?',
    answer: '',
  },
  {
    question: 'How do you integrate Jetboost with Webflow?',
    answer: '',
  },
];

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="bg-white py-20 px-4 text-gray-800">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Frequently Asked Questions (FAQs)</h2>
          <p className="text-sm text-gray-500">
            Got questions? We’ve got answers! Find solutions to common queries about our services, processes, and technology.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {faqData.map((faq, index) => (
            <div key={index} className="border-b pb-4">
              <button
                className={`w-full text-left text-sm md:text-base font-medium flex justify-between items-start ${
                  activeIndex === index ? 'text-blue-600' : 'text-gray-900'
                }`}
                onClick={() => handleToggle(index)}
              >
                <span>{faq.question}</span>
                <span className="text-xl">
                  {activeIndex === index ? '−' : '+'}
                </span>
              </button>
              {activeIndex === index && (
                <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
