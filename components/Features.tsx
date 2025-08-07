import React from 'react';
import { FEATURES_DATA } from '../constants';
import type { FeatureItem } from '../types';

const FeatureCard: React.FC<{ feature: FeatureItem }> = ({ feature }) => {
    const Icon = feature.icon;
    return (
        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
            <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-main-bg text-text-heading mb-6">
                <Icon className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-text-base mb-2">{feature.title}</h3>
            <p className="text-text-base">{feature.description}</p>
        </div>
    );
};

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-main-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-base">
            クリマルの<span className="text-text-heading">3つの特長</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-text-base">
            クリニックのWeb集患に関する「面倒」と「悩み」をまとめて解決します。
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES_DATA.map((feature, index) => (
            <FeatureCard key={index} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;