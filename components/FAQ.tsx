import React, { useState } from 'react';
import { FAQ_DATA } from '../constants';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';
import type { FAQItem } from '../types';

const FAQAccordion: React.FC<{ faq: FAQItem; index: number }> = ({ faq, index }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow-md">
      <button
        className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none hover:bg-gray-50 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-medium text-text-base">{faq.question}</span>
        {isOpen ? (
          <ChevronUpIcon className="h-5 w-5 text-text-heading flex-shrink-0" />
        ) : (
          <ChevronDownIcon className="h-5 w-5 text-text-heading flex-shrink-0" />
        )}
      </button>
      {isOpen && (
        <div className="px-6 pb-4">
          <div className="border-t border-gray-200 pt-4">
            <p className="text-text-base leading-relaxed">{faq.answer}</p>
          </div>
        </div>
      )}
    </div>
  );
};

const FAQ: React.FC = () => {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-base">
            <span className="text-text-heading">よくあるご質問</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-text-base">
            お客様からよくいただくご質問と回答をまとめました。
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {FAQ_DATA.map((faq, index) => (
              <FAQAccordion key={index} faq={faq} index={index} />
            ))}
          </div>
        </div>
        <div className="text-center mt-12">
          <p className="text-text-base mb-6">
            その他にもご不明な点がございましたら、お気軽にお問い合わせください。
          </p>
          <a href="#contact" className="inline-block bg-text-heading hover:bg-opacity-90 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-transform transform hover:scale-105">
            お問い合わせする
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;