import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-white pt-16 sm:pt-24 lg:pt-32 pb-16 sm:pb-20 lg:pb-24">
       <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-main-bg opacity-50" style={{clipPath: 'polygon(0 0, 100% 0, 100% 80%, 0 100%)'}}></div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center">
          <p className="inline-block bg-accent text-white text-sm font-semibold px-4 py-1 rounded-full mb-4">
            クリニックの集患をWebで強力サポート
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-base tracking-tight">
            <span className="block">そのWebサイト、</span>
            <span className="block text-text-heading">集患できていますか？</span>
          </h1>
          <p className="mt-6 max-w-2xl lg:max-w-none mx-auto text-lg sm:text-xl text-text-base break-keep">
            既存サイトはそのままに、集患に特化した「売れる」ページを丸投げで追加。
            <br />
            初期費用<span className="font-bold text-text-heading">0</span>円・月額<span className="font-bold text-text-heading">1</span>万円からの低コスト運用。
          </p>
          <div className="mt-10 flex justify-center gap-4 flex-wrap">
            <a href="#contact" className="inline-block bg-accent hover:opacity-90 text-white font-bold py-4 px-8 rounded-full shadow-xl text-lg transition-transform transform hover:scale-105">
              まずは無料で相談する
            </a>
            <a href="#features" className="inline-block bg-white hover:bg-gray-100 text-text-heading font-bold py-4 px-8 rounded-full shadow-xl text-lg transition-transform transform hover:scale-105 border border-gray-200">
              サービス詳細を見る
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;