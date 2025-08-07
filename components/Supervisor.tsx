import React from 'react';
import { AcademicCapIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

const Supervisor: React.FC = () => {
  return (
    <section className="py-20 bg-main-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-base">
            <span className="text-text-heading">医療監修</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-text-base">
            医療広告ガイドラインに準拠した、安心・信頼できるサイト作り。
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-text-heading text-white mb-6 mx-auto lg:mx-0">
                  <AcademicCapIcon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-text-base mb-4">
                  医療法・広告ガイドライン専門家による監修
                </h3>
                <p className="text-text-base leading-relaxed mb-6">
                  医療法や医療広告ガイドラインに精通した専門家が、サイトの全てのコンテンツをチェックし、監修いたします。
                  法的リスクを回避し、安心して運用いただけるサイトを提供します。
                </p>
                <div className="flex items-start space-x-3">
                  <ShieldCheckIcon className="h-6 w-6 text-success mt-1 flex-shrink-0" />
                  <div className="text-left">
                    <h4 className="font-bold text-text-base mb-1">コンプライアンス保証</h4>
                    <p className="text-text-base text-sm">医療広告ガイドラインに完全準拠</p>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-gradient-to-br from-main-bg to-accent-blue rounded-2xl p-8">
                  <div className="w-32 h-32 bg-white rounded-full mx-auto mb-6 flex items-center justify-center">
                    <AcademicCapIcon className="h-16 w-16 text-text-heading" />
                  </div>
                  <h4 className="text-xl font-bold text-text-base mb-2">
                    田中 弘一郎
                  </h4>
                  <p className="text-text-base text-sm mb-2">
                    医師・医療コンサルタント
                  </p>
                  <p className="text-text-base text-xs">
                    医療法・医療広告ガイドライン専門家<br />
                    20年以上の臨床経験
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="text-center mt-12">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-xl font-bold text-text-base mb-4">主なチェック項目</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-bold text-text-heading mb-2">誇大広告禁止</h4>
                <p className="text-text-base">「日本一」「世界初」などの表現のチェック</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-bold text-text-heading mb-2">不当記載禁止</h4>
                <p className="text-text-base">虚偽・誤解を招く表現のチェック</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-bold text-text-heading mb-2">患者体験談</h4>
                <p className="text-text-base">適切な体験談の記載方法</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Supervisor;