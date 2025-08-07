import React from 'react';
import { CheckIcon } from '@heroicons/react/24/solid';

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  note?: string;
}

const PRICING_DATA: PricingPlan[] = [
  {
    name: 'ベーシックプラン',
    price: '10,000',
    period: '月',
    description: '集患に必要な基本機能を搭載',
    features: [
      'ランディングページ制作',
      'スマホ対応デザイン',
      'SSL証明書対応',
      '基本的なSEO対策',
      'コンテンツ更新サポート',
      'メールサポート'
    ]
  },
  {
    name: 'スタンダードプラン',
    price: '20,000',
    period: '月',
    description: 'より効果的な集患を目指す方に',
    features: [
      'ベーシックプランの全機能',
      'LINE公式アカウント連携',
      'Web予約システム導入',
      'アクセス解析レポート',
      '月次改善提案',
      '優先サポート'
    ],
    highlighted: true
  },
  {
    name: 'プレミアムプラン',
    price: '30,000',
    period: '月',
    description: '競合との圧倒的な差別化を実現',
    features: [
      'スタンダードプランの全機能',
      '独自ドメイン設定',
      'リスティング広告連携',
      'SNS連携機能',
      'チャットボット導入',
      '24時間365日サポート'
    ],
    note: '最も人気のプランです'
  }
];

const PricingCard: React.FC<{ plan: PricingPlan }> = ({ plan }) => {
  return (
    <div className={`relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8 ${
      plan.highlighted ? 'ring-2 ring-text-heading transform scale-105' : ''
    }`}>
      {plan.highlighted && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-text-heading text-white px-4 py-1 rounded-full text-sm font-medium">
            おすすめ
          </span>
        </div>
      )}
      {plan.note && (
        <div className="absolute -top-3 right-4">
          <span className="bg-accent text-white px-3 py-1 rounded-full text-xs font-medium">
            {plan.note}
          </span>
        </div>
      )}
      <div className="text-center mb-8">
        <h3 className="text-xl font-bold text-text-base mb-2">{plan.name}</h3>
        <div className="mb-4">
          <span className="text-4xl font-extrabold text-text-heading">¥{plan.price}</span>
          <span className="text-text-base ml-1">/{plan.period}</span>
        </div>
        <p className="text-text-base">{plan.description}</p>
      </div>
      <ul className="space-y-4 mb-8">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <CheckIcon className="h-5 w-5 text-success mt-0.5 mr-3 flex-shrink-0" />
            <span className="text-text-base">{feature}</span>
          </li>
        ))}
      </ul>
      <div className="text-center">
        <a 
          href="#contact" 
          className={`inline-block font-bold py-3 px-6 rounded-full shadow-lg transition-transform transform hover:scale-105 ${
            plan.highlighted 
              ? 'bg-text-heading hover:bg-opacity-90 text-white' 
              : 'bg-white hover:bg-gray-100 text-text-heading border border-gray-200'
          }`}
        >
          このプランで申し込む
        </a>
      </div>
    </div>
  );
};

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-base">
            <span className="text-text-heading">料金プラン</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-text-base">
            初期費用0円、シンプルな料金体系で始めやすく、継続しやすい。
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {PRICING_DATA.map((plan, index) => (
            <PricingCard key={index} plan={plan} />
          ))}
        </div>
        <div className="text-center mt-16">
          <div className="bg-main-bg p-8 rounded-2xl max-w-4xl mx-auto">
            <h3 className="text-xl font-bold text-text-base mb-4">初期費用0円キャンペーン実施中！</h3>
            <p className="text-text-base mb-6">
              通常100,000円の初期費用が今なら0円で始められます。<br />
              まずはお気軽に無料相談から始めてみませんか？
            </p>
            <a href="#contact" className="inline-block bg-accent hover:opacity-90 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-transform transform hover:scale-105">
              無料相談を申し込む
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;