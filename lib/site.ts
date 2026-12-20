import type { Locale } from './i18n';
import { CHANNEL_URL } from './youtube.ts';

export const BRAND = {zh: '人蔘 Try Catch', en: 'Ginseng Try Catch'} as const;
export { CHANNEL_URL };
export const PA_CAFE_URL = 'https://pacafe.dnplus.dev';
/** Set when the Discord server opens; until then /community shows "opening soon" and points to the newsletter. */
export const DISCORD_INVITE_URL: string | null = null;

export type Social = {name: string; url: string; icon: 'youtube' | 'threads' | 'instagram' | 'x' | 'facebook'};
const YOUTUBE: Social = {name: 'YouTube', url: CHANNEL_URL, icon: 'youtube'};
const THREADS: Social = {name: 'Threads', url: 'https://www.threads.com/@ginsengtrycatch', icon: 'threads'};
const INSTAGRAM: Social = {name: 'Instagram', url: 'https://www.instagram.com/ginsengtrycatch/', icon: 'instagram'};
const FACEBOOK: Social = {name: 'Facebook', url: 'https://www.facebook.com/ginsengtrycatch', icon: 'facebook'};
/** X is the English channel, so English pages list it first. */
export const X_ACCOUNT: Social = {name: 'X', url: 'https://x.com/ginsengtrycatch', icon: 'x'};
export function socials(locale: Locale): Social[] {
  return locale === 'en' ? [X_ACCOUNT, YOUTUBE, THREADS, INSTAGRAM, FACEBOOK] : [YOUTUBE, THREADS, INSTAGRAM, FACEBOOK, X_ACCOUNT];
}

type Text = Record<Locale, string>;
export type LabItem = {
  id: string; url: string; icon: 'coffee' | 'terminal'; status: 'live' | 'beta' | 'idea';
  kicker: Text; title: Text; body: Text; cta: Text; video?: string; featured?: boolean;
  image?: {src: string; width: number; height: number};
};
/** Products and experiments shown on the home page and /lab. New small tools go here. */
export const LAB: LabItem[] = [
  {
    id: 'pa-cafe', url: PA_CAFE_URL, icon: 'coffee', status: 'live', video: 'tbj0Azzlguw', featured: true,
    kicker: {'zh-TW': '一人公司的 AI 小屋', en: 'A home for your AI team'},
    title: {'zh-TW': 'PA Cafe', en: 'PA Cafe'},
    body: {'zh-TW': '把常用的 AI 助手請進同一間咖啡廳。交代完工作，打開小屋就知道誰在忙、誰交了稿，還有哪件事等你拍板。', en: 'Invite your AI assistants to work in one cafe. Hand out tasks, then check in to see who’s busy, what’s ready to review, and where your team needs a decision.'},
    cta: {'zh-TW': '走進小屋', en: 'Visit PA Cafe'},
    image: {src: '/lab/pa-cafe.webp', width: 720, height: 520},
  },
  {
    id: 'genio', url: 'https://genio.sh', icon: 'terminal', status: 'beta', video: 'bvRPXARAK0A',
    kicker: {'zh-TW': '實驗 · 企業 AI 實作', en: 'Experiment · Enterprise AI'},
    title: {'zh-TW': 'Genio One', en: 'Genio One'},
    body: {'zh-TW': '從 AI 代理到企業存取治理，把實驗往真實工作再推進一步。', en: 'From AI agents to enterprise access governance: pushing the experiment one step closer to real work.'},
    cta: {'zh-TW': '看看專案', en: 'See the project'},
    image: {src: '/lab/genio.webp', width: 800, height: 420},
  },
];
