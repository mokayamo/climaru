import React, { useState } from 'react';
import { PhoneIcon, EnvelopeIcon, MapPinIcon } from '@heroicons/react/24/outline';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    clinicName: '',
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: フォーム送信処理を実装
    console.log('Form submitted:', formData);
    alert('お問い合わせありがとうございます。弊社より、3営業日以内に回答いたします。');
  };

  return (
    <section id="contact" className="py-20 bg-main-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-base">
            <span className="text-text-heading">無料相談・お問い合わせ</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-text-base">
            まずはお気軽にご相談ください。クリニックの現状やご要望をお伺いし、最適な提案をいたします。
          </p>
        </div>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-text-base mb-6">お問い合わせフォーム</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="clinicName" className="block text-sm font-medium text-text-base mb-2">
                    クリニック名 <span className="text-accent">*</span>
                  </label>
                  <input
                    type="text"
                    id="clinicName"
                    name="clinicName"
                    value={formData.clinicName}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-text-heading focus:border-transparent"
                    placeholder="例：田中クリニック"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-text-base mb-2">
                      お名前 <span className="text-accent">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-text-heading focus:border-transparent"
                      placeholder="例：田中 太郎"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-text-base mb-2">
                      電話番号 <span className="text-accent">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-text-heading focus:border-transparent"
                      placeholder="例：03-1234-5678"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-text-base mb-2">
                    メールアドレス <span className="text-accent">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-text-heading focus:border-transparent"
                    placeholder="例：info@clinic.co.jp"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-text-base mb-2">
                    お問い合わせ内容
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-text-heading focus:border-transparent"
                    placeholder="現在のサイトの状況や、求める効果などをお書きください。"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-accent hover:opacity-90 text-white font-bold py-4 px-6 rounded-full shadow-lg transition-transform transform hover:scale-105"
                >
                  無料相談を申し込む
                </button>
              </form>
            </div>
            <div className="space-y-8">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-text-base mb-6">お電話でのお問い合わせ</h3>
                <div className="space-y-6">
                  <div className="flex items-center">
                    <PhoneIcon className="h-6 w-6 text-text-heading mr-4 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-text-base text-lg">0120-123-456</p>
                      <p className="text-text-base text-sm">平日 9:00-18:00（土日祥日除く）</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <EnvelopeIcon className="h-6 w-6 text-text-heading mr-4 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-text-base">info@climaru.com</p>
                      <p className="text-text-base text-sm">メールの回答は3営業日以内</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <MapPinIcon className="h-6 w-6 text-text-heading mr-4 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-text-base">東京オフィス</p>
                      <p className="text-text-base text-sm">〒150-0001 東京都渋谷区1-1-1</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-text-heading to-accent-blue text-white rounded-2xl shadow-lg p-8">
                <h3 className="text-xl font-bold mb-4">今なら初期費用0円！</h3>
                <p className="mb-4">通常100,000円の初期費用が今なら無料で始められます。</p>
                <p className="text-sm opacity-90">キャンペーン期限ありのため、お早めにご連絡ください。</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;