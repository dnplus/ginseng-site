import { env } from 'cloudflare:workers';
import { PageTop, SiteFooter } from '../components/chrome';
import { dictionary } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';
import { serializeJsonLd } from '@/lib/jsonld';
import {
  AI_ADOPTION_DESCRIPTION, AI_ADOPTION_HEADING, AI_ADOPTION_LOCALES, AI_ADOPTION_PATH,
  AI_ADOPTION_READINGS, AI_ADOPTION_TITLE, aiAdoptionJsonLd,
} from '@/lib/ai-adoption';

export const metadata = pageMetadata('zh-TW', AI_ADOPTION_PATH, {
  title: AI_ADOPTION_TITLE, description: AI_ADOPTION_DESCRIPTION, available: AI_ADOPTION_LOCALES,
});

export default function Page() {
  const origin = env.SITE_URL || 'https://ginseng.dnplus.dev';
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: serializeJsonLd(aiAdoptionJsonLd(origin))}}/>
    <a className="skip-link" href="#main">{dictionary('zh-TW').skip}</a>
    <PageTop locale="zh-TW" path={AI_ADOPTION_PATH} available={AI_ADOPTION_LOCALES}/>
    <main id="main" className="article-page">
      <article className="article" aria-labelledby="adoption-title">
        <p className="section-sticker">企業 AI 實戰</p>
        <h1 id="adoption-title">{AI_ADOPTION_HEADING}</h1>
        <p className="article-lead">公司買了 ChatGPT、Claude 或其他 AI 工具，下一步呢？企業 AI 落地不是讓每個人多開一個聊天視窗，而是讓一條真實工作流程更快、更穩，而且出錯時有人能接手。</p>
        <div className="hero-actions">
          <a className="button primary" href="#checklist">看導入與驗收清單</a>
          <a className="button ghost" href="/#contact">聊聊企業合作</a>
        </div>
        <div className="prose">
          <p>我是人蔘，技術主管與 AI 實驗者。這裡整理我在部門 AI 助理試用、Agent 工程與自動化實作時學到的方法，適合正在規劃企業 AI 導入的台灣主管、IT 團隊和數位種子人員。以下是判斷框架與示例，不是客戶成效保證。</p>
          <h2>企業 AI 可以先從哪些場景開始？</h2>
          <ul>
            <li><strong>行政與業務：</strong>整理來信、會議紀錄與待辦，產出可核對的回覆草稿。寄出前由人確認。</li>
            <li><strong>IT 與客服：</strong>從工單文字找類別、整理查詢證據，提出處理建議。查不到資料時說明原因，不自行變更正式系統。</li>
            <li><strong>工程開發：</strong>把重複操作變成可測試的工具，讓 AI 協助撰寫、分析和修正，最後以實際操作、測試與審閱驗收。</li>
          </ul>
          <p>挑一條每週重複發生、現有流程及責任人都說得清楚的工作，先做小規模試用（PoC）。不用一開始就換掉 ERP、CRM 或既有工單系統。</p>
          <h2>不一定每條流程都需要 AI Agent</h2>
          <p>可以先把問題拆成三種：一般程式處理明確規則；分類器或抽取模型處理不整齊的資料；只有需要多步驟判斷、查詢或處理例外的部分，才交給能選擇工具的 AI Agent。這不是能力比賽，而是在同一個品質要求下挑成本與風險最低的方法。<a href="/blog/ep122">看三層架構的工單案例</a>。</p>
          <h2 id="checklist">企業 AI 導入與 PoC 驗收清單</h2>
          <ol>
            <li><strong>盤點流程與基準：</strong>先記錄人工處理量、耗時、錯誤與重工；確認希望改善的指標以及驗收人。</li>
            <li><strong>資料與權限：</strong>列出資料來源、允許讀取的範圍與管理者；選雲端或地端模型前確認公司的資料政策。不要把整個公司帳號交給 Agent。</li>
            <li><strong>只讀試驗：</strong>用去識別或合成資料先驗證流程，包含正常、找不到資料及例外情境；寫入、外發與高風險動作保留人工核准。</li>
            <li><strong>衡量實際效益：</strong>用相同品質標準比較流程前後的中位耗時、人工重做率、每件任務成本、端到端完成率；把模型費、工具整合及維護工時列入。</li>
            <li><strong>正式化與治理：</strong>定義身分、最小權限、紀錄、監控、停用與回復機制，先驗收再逐步擴大使用。</li>
          </ol>
          <p>例如，同一份回覆草稿原本要花 20 分鐘，試用後即使 AI 只花 2 分鐘生成，也要把人工核對、修正與例外處理時間算進去。只有交付品質相當且整體處理時間真的下降，才能判斷是否值得擴大。這是示意算法，不是宣稱已達成的節省比例。</p>
          <h2>實戰閱讀：選型、治理與交付</h2>
          <ul>
            {AI_ADOPTION_READINGS.map(reading => <li key={reading.slug}><a href={`/blog/${reading.slug}`}>{reading.title}</a><br/>{reading.description}</li>)}
          </ul>
          <h2>想先親手體驗多個 AI 助手怎麼協作？</h2>
          <p><a href="https://pacafe.dnplus.dev/">PA Cafe 小屋</a> 是我做給個人與一人公司的 AI 協作產品，讓不同來源的助手在一個地方接任務、回報和等待審核。它可以作為理解多 Agent 工作方式的起點，但不等同企業內網部署、權限治理或客製系統整合方案。</p>
          <h2>企業分享、工作坊與技術實作交流</h2>
          <p>如果你在評估企業 AI 內訓、流程自動化、AI Agent 導入或技術顧問合作，歡迎說明目前的流程、想解決的問題、期望成果及資料使用限制。先釐清適合的工具與最小可驗證情境，再討論下一步。</p>
        </div>
        <div className="hero-actions">
          <a className="button primary" href="/#contact">聯繫人蔘</a>
          <a className="button ghost" href="/blog">閱讀其他 AI 實作文章</a>
        </div>
      </article>
    </main>
    <SiteFooter locale="zh-TW" path={AI_ADOPTION_PATH} available={AI_ADOPTION_LOCALES}/>
  </>;
}
