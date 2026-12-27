import { BRAND } from './site.ts';

export const AI_ADOPTION_PATH = '/ai-adoption';
export const AI_ADOPTION_LOCALES = ['zh-TW'] as const;
export const AI_ADOPTION_TITLE = '台灣企業 AI 導入與落地實戰｜人蔘 Try Catch';
export const AI_ADOPTION_HEADING = '企業 AI 導入與落地：從一條流程開始';
export const AI_ADOPTION_DESCRIPTION = '給台灣企業主管、IT 與部門種子人員的 AI 導入指南：從流程盤點、AI Agent 選型、權限治理到 PoC 驗收，搭配人蔘的真實實作筆記。';

export const AI_ADOPTION_READINGS = [
  {slug: 'ep122', title: 'AI Agent、分類器還是一般程式？先選對架構', description: '用工單與票據對照三層架構，理解成本、準確度和資安風險。'},
  {slug: 'ep098', title: '部門 AI 助理試用：開源 Rakazo 的選型與部署', description: '從個人工具搬到部門共用環境，拆解 SSO、權限隔離、人工核准與稽核。'},
  {slug: 'ep128', title: '導入 AI 後，為什麼整體交付還是慢？', description: '從開發速度、審查與驗收的瓶頸，理解為什麼要改工作流程，而不是只換工具。'},
  {slug: 'geo-agent-discovery', title: 'GEO 與 Agent Discovery：如何驗證 AI 看得見你的官網', description: '用實際搜尋與操作測試拆解行銷說法，區分搜尋可見性、讀取內容與可執行動作。'},
] as const;

export function aiAdoptionJsonLd(origin: string) {
  const base = origin.replace(/\/+$/, '');
  const url = base + AI_ADOPTION_PATH;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {'@type': 'WebPage', '@id': url, url, name: AI_ADOPTION_HEADING, description: AI_ADOPTION_DESCRIPTION,
        inLanguage: 'zh-Hant-TW', isPartOf: {'@type': 'WebSite', name: BRAND.zh, url: base + '/'},
        about: {'@type': 'Thing', name: '企業 AI 導入與落地'}},
      {'@type': 'BreadcrumbList', itemListElement: [
        {'@type': 'ListItem', position: 1, name: BRAND.zh, item: base + '/'},
        {'@type': 'ListItem', position: 2, name: AI_ADOPTION_HEADING, item: url},
      ]},
    ],
  };
}
