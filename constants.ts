import type { FAQItem, FeatureItem } from './types';
import { SparklesIcon, CursorArrowRaysIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

export const NAV_LINKS = [
  { name: '特長', href: '#features' },
  { name: 'サンプル', href: '#sample' },
  { name: '料金', href: '#pricing' },
  { name: '流れ', href: '#flow' },
  { name: 'FAQ', href: '#faq' },
];

export const FEATURES_DATA: FeatureItem[] = [
  {
    icon: SparklesIcon,
    title: '低コスト・丸投げOK',
    description: 'AIを活用した効率的な制作フローで初期費用0円、月額1万円を実現。ヒアリング後は基本的に丸投げでOK。テキストや画像の修正も無制限で対応します。'
  },
  {
    icon: CursorArrowRaysIcon,
    title: '集患に特化した構成',
    description: '単なる綺麗なサイトではなく、患者さんが「来院したい」と思う心理導線を設計。LINEやWeb予約へのスムーズな連携で、問い合わせ増に直結させます。'
  },
  {
    icon: ShieldCheckIcon,
    title: '安心の保守・運用',
    description: 'Vercelでの高速・安定ホスティング、常時SSL化によるセキュリティ対策、ドメイン管理など、専門的なことは全てお任せください。医療広告ガイドラインにも配慮します。'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    question: '契約期間に縛りはありますか？',
    answer: 'はい、本サービスは1年契約となり、以降1年ごとの自動更新となります。コストを抑え、継続的なサポートを提供するための料金体系です。'
  },
  {
    question: '解約時にサイトはどうなりますか？',
    answer: 'ご希望の場合は、100,000円（税抜）でサイトデータ一式を譲渡いたします。お客様ご自身で他のサーバーに移管して運用を継続することが可能です。'
  },
  {
    question: 'すでにあるホームページはどうすれば良いですか？',
    answer: '既存のホームページはそのままご利用いただけます。当サービスで作成する集患特化ページから、既存サイトの詳しい情報ページへリンクを貼ることも可能です。'
  },
  {
    question: 'ドメインは自分で用意する必要がありますか？',
    answer: 'いいえ、ドメインの取得・管理も月額費用に含まれておりますので、お客様でご用意いただく必要はございません。すでにお持ちのドメインを利用したい場合はご相談ください。'
  },
  {
    question: '写真や文章はこちらで用意するのですか？',
    answer: '基本的な文章の作成や、イメージに合う写真素材（フリー素材）のご提案は当サービスで行います。もちろん、クリニック様でご用意いただいたお写真や文章を使用することも可能です。'
  }
];