import React from 'react';

interface SampleItem {
  title: string;
  description: string;
  category: string;
  url: string;
}

const SAMPLE_DATA: SampleItem[] = [
  {
    title: '田中皮膚科クリニック',
    description: 'アトピー・ニキビ治療に特化した分かりやすい構成で、問い合わせ数が3倍に増加',
    category: '皮膚科',
    url: '#'
  },
  {
    title: 'やまだ歯科医院',
    description: 'インプラント・審美歯科の症例を効果的に配置し、高額治療の受診率が向上',
    category: '歯科',
    url: '#'
  },
  {
    title: '佐藤整形外科',
    description: 'リハビリテーション設備のアピールにより、競合との差別化に成功',
    category: '整形外科',
    url: '#'
  }
];

const SampleCard: React.FC<{ sample: SampleItem }> = ({ sample }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="h-48 bg-gradient-to-br from-main-bg to-accent-blue"></div>
      <div className="p-6">
        <div className="inline-block bg-accent text-white text-xs font-semibold px-2 py-1 rounded-full mb-3">
          {sample.category}
        </div>
        <h3 className="text-xl font-bold text-text-base mb-2">{sample.title}</h3>
        <p className="text-text-base text-sm leading-relaxed mb-4">{sample.description}</p>
        <a href={sample.url} className="inline-flex items-center text-text-heading hover:text-accent font-medium text-sm transition-colors">
          サイトを見る
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </div>
  );
};

const SampleSite: React.FC = () => {
  return (
    <section id="sample" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-base">
            <span className="text-text-heading">導入事例・サンプルサイト</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-text-base">
            実際にクリマルで制作したサイトの成果と、集患効果をご紹介します。
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SAMPLE_DATA.map((sample, index) => (
            <SampleCard key={index} sample={sample} />
          ))}
        </div>
        <div className="text-center mt-12">
          <p className="text-text-base mb-6">
            もっと詳しい導入事例や制作実績をお知りになりたい方は、お気軽にお問い合わせください。
          </p>
          <a href="#contact" className="inline-block bg-text-heading hover:bg-opacity-90 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-transform transform hover:scale-105">
            導入事例の詳細を問い合わせる
          </a>
        </div>
      </div>
    </section>
  );
};

export default SampleSite;