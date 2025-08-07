import React from 'react';
import { NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-footer-bg text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <h3 className="text-2xl font-bold mb-4">クリマル</h3>
            <p className="text-gray-300 mb-4">
              クリニックの集患をWebで強力サポート。初期費用0円・月額1万円からの低コスト運用。
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">サービス</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-300 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">お問い合わせ</h4>
            <div className="space-y-2 text-gray-300">
              <p>電話：0120-123-456</p>
              <p>メール：info@climaru.com</p>
              <p>時間：平日 9:00-18:00</p>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4">企業情報</h4>
            <div className="space-y-2 text-gray-300 text-sm">
              <p>株式会社クリマル</p>
              <p>〒150-0001</p>
              <p>東京都渋谷区1-1-1</p>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-600 mt-8 pt-8 text-center">
          <p className="text-gray-300 text-sm">
            &copy; 2024 クリマル. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;