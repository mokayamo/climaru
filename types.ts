import type React from 'react';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FeatureItem {
  icon: React.ElementType;
  title: string;
  description: string;
}