import React from 'react';

interface FlowStep {
  number: number;
  title: string;
  description: string;
  note?: string;
}

const FLOW_DATA: FlowStep[] = [
  {
    number: 1,
    title: 'お問い合わせ・ヒアリング',
    description: 'まずはお電話またはWebフォームでお気軽にお問い合わせください。クリニックの特色やターゲット患者様についてお伺いします。',
    note: 'ヒアリングは無料です'
  },
  {
    number: 2,
    title: '企画・設計・制作',
    description: 'ヒアリング内容を元に、集患に最適化されたサイト構成を企画します。デザイン・コーディングまで一連の作業を実施します。',
    note: '約2週間で完成'
  },
  {
    number: 3,
    title: '確認・修正・公開',
    description: '完成したサイトをご確認いただき、必要に応じて修正します。ご納得いただいた上で、本格公開いたします。',
    note: '修正回数に制限なし'
  },
  {
    number: 4,
    title: '運用サポート開始',
    description: '公開後は継続的にアクセス解析や改善提案を実施し、集患効果を最大化します。コンテンツ更新もお任せください。',
    note: '月額料金には運用サポートも含まれています'
  }
];

const FlowStep: React.FC<{ step: FlowStep; isLast: boolean }> = ({ step, isLast }) => {
  return (
    <div className="relative">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <div className="w-16 h-16 bg-text-heading rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
            {step.number}
          </div>
        </div>
        <div className="ml-6 flex-1">
          <h3 className="text-xl font-bold text-text-base mb-2">{step.title}</h3>
          <p className="text-text-base leading-relaxed mb-2">{step.description}</p>
          {step.note && (
            <p className="inline-block bg-accent text-white text-sm px-3 py-1 rounded-full font-medium">
              {step.note}
            </p>
          )}
        </div>
      </div>
      {!isLast && (
        <div className="absolute left-8 top-16 w-0.5 h-16 bg-gradient-to-b from-text-heading to-main-bg"></div>
      )}
    </div>
  );
};

const Flow: React.FC = () => {
  return (
    <section id="flow" className="py-20 bg-main-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-base">
            <span className="text-text-heading">導入までのかんたん4ステップ</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-text-base">
            お問い合わせからサイト公開まで、シンプルなプロセスで進めていきます。
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {FLOW_DATA.map((step, index) => (
              <FlowStep key={step.number} step={step} isLast={index === FLOW_DATA.length - 1} />
            ))}
          </div>
        </div>
        <div className="text-center mt-16">
          <p className="text-text-base mb-6 text-lg">
            まずはお気軽に無料相談から始めてみませんか？
          </p>
          <a href="#contact" className="inline-block bg-accent hover:opacity-90 text-white font-bold py-4 px-8 rounded-full shadow-xl text-lg transition-transform transform hover:scale-105">
            無料相談を申し込む
          </a>
        </div>
      </div>
    </section>
  );
};

export default Flow;