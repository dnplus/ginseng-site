# 人蔘 Try Catch

[GitHub 原始碼](https://github.com/dnplus/ginseng-site)

已部署：[ginseng.dnplus.dev](https://ginseng.dnplus.dev)。

2026-10-19 已建立專用 D1 並套用 migrations。首頁與表單可公開使用；目前 `CF_ACCESS_AUD` 未設定，後台頁面與匯出一律拒絕存取，等待具備 Access 管理權限後再開通管理者登入。

從 ChatGPT Sites 完整下載後，改成獨立的 Cloudflare Workers 專案。保留原網站畫面、圖片、合作表單、電子報訂閱、退訂、管理工作站與 CSV 匯出。

使用既有 Vinext / React / Cloudflare Vite plugin，在 Workers 執行 SSR 與 API；D1 保存訂閱、合作詢問和短期限流紀錄。後台使用 Cloudflare Access JWT 驗證。Sites 的登入、連接器和建置腳本已移除。

## 本地執行

需要 Node.js 22.13 以上與 pnpm 11.25.0（package.json 已固定版本）。

```bash
pnpm install --frozen-lockfile
cp .dev.vars.example .dev.vars
pnpm db:migrate
pnpm dev
```

開啟 http://localhost:5173。D1 資料保存在 `.wrangler/state`；本地表單可直接測試。未配置有效的 Cloudflare Access 身分時，`/studio` 不讀取資料，匯出 API 拒絕存取。本地沒有假登入。

若 5173 已被其他服務使用，可執行 `pnpm dev --port 5180` 或 `pnpm preview --port 5180`，並以 `pnpm test:smoke http://127.0.0.1:5180` 測試該網址。

```bash
pnpm check
pnpm test
pnpm build
pnpm preview
# 在另一個終端機執行；會使用並清理合成測試資料
pnpm test:smoke
```

`pnpm preview` 執行正式建置產物，使用相同的本地 D1。Smoke test 會驗證頁面、圖片、表單寫入與讀回、重複訂閱、退訂、Origin/同意檢查、限流及匯出權限。JWT 測試使用合成金鑰驗證有效與無效憑證。

## 自動部署（GitHub Actions）

- **PR**：`.github/workflows/ci.yml` 跑 `pnpm check`、`pnpm test`、正式 build，並對 build 跑 `pnpm test:smoke`（只用 CI 機器上的本地 D1）。
- **合併到 `main`**：`.github/workflows/deploy.yml` 先跑同一套檢查，再 `pnpm db:migrate:remote` 套用新的 D1 migration，然後 `pnpm run deploy`，最後確認正式站幾個頁面回 200。一次只跑一個部署，後到的排隊等。也可以在 Actions 頁手動執行（workflow_dispatch）。
- **一次性設定**：在 Cloudflare 建帳戶 API token，權限盡量小：
  - 帳戶：D1 Edit、Account Settings Read
  - Workers › `ginseng-try-catch`：Individual Workers Editor
  - Zone `dnplus.dev`：Workers Routes Edit（自訂網域需要）

  `workers_dev` 關閉，所以不需要帳戶層級的 Workers Scripts 權限；之後若打開 workers.dev，wrangler 會讀帳戶的 workers.dev 子網域，token 要再加帳戶層級的 Workers Scripts 權限。token 存成 GitHub `production` environment 的 secret `CLOUDFLARE_API_TOKEN`（environment 限定只有 `main` 能部署）。Worker 的 secret（`STUDIO_OWNER_EMAIL`、`RESEND_API_KEY` 等）照舊用 `wrangler secret put` 設一次即可，部署不會覆蓋。
- Migration 只新增欄位與資料表，套用後、新版上線前舊版仍可正常運作；若之後要刪欄位或改名，請分兩次部署。

## 部署到你的 Cloudflare 帳戶

1. 執行 `pnpm exec wrangler login`，再以 `pnpm exec wrangler whoami` 確認帳戶。
2. 本專案已綁定 `ginseng-try-catch` D1。若部署到其他帳號，先執行 `pnpm db:create`，再將新的 D1 UUID 填入 `wrangler.jsonc` 的 `d1_databases[0].database_id`。
3. 在 Cloudflare Zero Trust 建立 Self-hosted Access application，使用同一 application 保護實際部署主機上的 `/studio`、`/studio/*`、`/api/studio/*`，Allow policy 限制為管理者 Email。若之後再開啟 workers.dev 或其他網域，每個 hostname 都要各自加入。
4. 在 `wrangler.jsonc` 設定 `SITE_URL` 為實際 HTTPS 網址、`CF_ACCESS_TEAM_DOMAIN` 為完整的 `https://<team>.cloudflareaccess.com`、`CF_ACCESS_AUD` 為該 application 的 AUD。
5. 執行 `pnpm exec wrangler secret put STUDIO_OWNER_EMAIL`，輸入允許管理後台的 Email。不可放在前端程式或提交到 Git 的檔案。
6. 執行 `pnpm db:migrate:remote` 建立遠端資料表，再執行 `pnpm deploy`。部署指令會重新 build，確保最新 D1 與環境設定寫入建置。

替換 D1 UUID 也會改變本地資料庫識別；之後繼續本地開發前請再執行 `pnpm db:migrate`，舊的本地測試資料不會自動移入新識別的資料庫。

`pnpm deploy:dry-run` 只產生部署檢核產物。對外只有自訂網域 `ginseng.dnplus.dev`，另外根網域 `dnplus.dev` 也掛在這個 Worker 上：只回 `/ads.txt`（AdSense 只收根網域，用它驗證），其他網址一律 301 轉到 `ginseng.dnplus.dev`（`lib/ads.ts`）；`workers_dev`（`*.workers.dev` 網址）與 `preview_urls`（每版額外產生的網址）都關閉，避免出現未受 Access 保護的後台入口，部署用的 API token 也不需要帳號層級的 Workers 權限。

JWT 驗證會檢查 Cloudflare 公開金鑰簽章、issuer、AUD、有效期限及管理者 Email；不接受 caller 提供的 Email 或 Sites 登入標頭。設定缺漏或驗證失敗時後台一律拒絕，管理頁及匯出回應不會被快取。

## 資料與功能

- `/`：個人介紹、PA Cafe 小屋、Genio One、YouTube／Threads／Instagram、合作聯繫及電子報。影片區由 Worker 讀取頻道 RSS；RSS 無法使用時讀取 YouTube 公開影片頁（`lib/youtube.ts`），每個 isolate 快取 15 分鐘；兩個來源都無法取得時會標示並顯示內建清單（最近更新：2026-10-19；備用清單不顯示觀看次數）。Nunito Sans 由本站提供，Noto Sans TC 來自 Google Fonts，影片縮圖來自 i.ytimg.com。主 CTA 是訂閱 YouTube（`SUBSCRIBE_URL`，帶 `sub_confirmation=1`、新分頁開啟，點擊送 GTM 事件 `youtube_subscribe_click`）：頁首按鈕中英兩語都是它，中文 hero 主按鈕也是它，英文 hero 主按鈕維持 PA Cafe。
- `/en`：英文首頁。多語系規則：預設語言（繁中）在根目錄，其他語言加路徑前綴，避免既有網址與影片 QR code 失效；`lib/i18n.ts` 管理語系、路徑與介面字典，每頁用 `lib/metadata.ts` 輸出 canonical 與 `hreflang`（只列該頁實際存在的語言）。`worker.ts` 依路徑設定 `<html lang>`，不依瀏覽器語言自動轉址，改由頁首語言切換。
- `/lab`、`/en/lab` 與首頁專案區共用 `lib/site.ts` 的 `LAB`。PA Cafe 的遊戲由小屋內的遊戲角統一介紹，官網只連到小屋首頁。卡片圖片存放在 `public/lab/`，在清單填入原圖寬高。實驗室的分享圖使用 `public/lab/pa-cafe-social.png`（1200 × 630）。
- `/ai-adoption`：繁中企業 AI 導入主題入口，串接真實實作文章、合作表單及一人公司產品；由 SSR 產生正文、canonical、WebPage 與 BreadcrumbList，加入 sitemap，沒有英文頁時不標示英文 hreflang。
- `/community`、`/en/community`：Discord 社群介紹；`lib/site.ts` 的 `DISCORD_INVITE_URL` 設定後顯示加入按鈕，未設定時顯示「即將開放」並導向電子報。社群帳號（YouTube、Threads、Instagram、Facebook、X）集中在同一檔案；X 是英文主力，英文頁排第一。
- `/blog`、`/blog/<slug>`、`/en/blog`：部落格。文章是 `content/posts/<語系>/<slug>.md`（front matter 欄位見 `lib/blog.ts`），建置時打包進 Worker；翻譯版用同一個 slug 放到另一個語系資料夾，頁面會自動互相連結並輸出 `hreflang`。`draft: true` 只在 `pnpm dev` 顯示。
  - 從 Notion 搬文章（在 `ntn whoami` 已登入的機器）：`node scripts/import-notion.mjs <Notion 網址> --slug ep082 --date 2026-10-25 --episode 82 --youtube <影片 id>`，圖片會下載到 `public/blog/<slug>/<語系>-NN.<副檔名>`（翻譯版同 slug 也不會互相覆蓋）。
  - 從 ARS 集數產生草稿：`node --experimental-strip-types scripts/episode-to-post.mjs <ARS>/src/episodes/ginseng-channel/ep087/episode.ts --youtube <id> --date <首播日>`。
- `/ep/<集數>`：影片 QR code 與說明欄用的固定短網址（`/ep/87`、`/ep/087`、`/ep/EP087` 都可）。本站有該集文章就導過去，否則導到 `lib/episodes.ts` 的 Notion 舊文，再不然導到文章列表；用 302，搬家後同一個短網址自動換目的地。已發布的 Notion 頁面請保留，舊影片的 QR code 仍指向它們。
- `/feed.xml`、`/en/feed.xml`：各語系 RSS；`/sitemap.xml` 含各語系 `hreflang`。
- `/brand/footer.js`：產品與實驗室小工具共用的品牌頁尾（Web Component，樣式在 shadow DOM 裡，不會跟工具本身的 CSS 互相影響）。在工具頁面加 `<script src="https://ginseng.dnplus.dev/brand/footer.js" defer></script>` 與 `<ginseng-footer ref="工具 id"></ginseng-footer>`；連結會帶 `?ref=` 方便看是哪個工具帶來的流量。`lang` 預設跟隨頁面，`theme="dark"` 為深色版。預覽：`/brand/`。工具若有 CSP，`script-src` 要允許本站。
- `/studio`：管理工作站，顯示最近資料並可匯出 CSV。
- `/unsubscribe?token=...`：確認退訂；每位訂閱者的網址包含於 CSV。
- `/privacy`：資料使用說明。
- `migrations/0001_initial.sql`：D1 初始 schema。

這次下載取得原始碼與靜態資產，**不包含 Sites 正式 D1 的訂閱者或合作紀錄**。新的 D1 從空資料表開始。原 Sites 的發布與存取設定沒有更動。

電子報採雙重確認（double opt-in，migration `0003`）：表單送出後訂閱者為 `pending`，系統以 `NEWSLETTER_EMAIL` binding（只允許 `ginseng@dnplus.dev` 寄件、不限收件人）寄確認信，點 `/newsletter/confirm` 的按鈕後才變成 `active`；連結 7 天有效，同一信箱 10 分鐘內不重寄。舊的 single opt-in 訂閱者維持 `active`。訂閱者會記錄語言（`locale`）與來源（`source`）。

為了不讓訂閱表單被拿來轟炸別人的信箱（migration `0006`，數值在 `lib/newsletter-email.ts`）：

- 同一個信箱 24 小時內最多寄 3 封確認信，不論是誰送出表單、信箱是待確認還是已退訂；超過後表單照樣回成功，但不寄信。
- 表單限流（訂閱、合作等每個表單各自每小時 12 次）以連線計算：IPv4 算單一位址，IPv6 算整個 /64（`lib/rate-limit.ts`），換同一段裡的位址不會多出額度。
- 從未確認過的訂閱，在最後一封確認信的 30 天後刪除。沒有排程，由後續的訂閱請求順手清理；曾經訂閱或退訂過的紀錄不會被刪。

本站自己寄的信（確認信）都帶 `lib/newsletter-email.ts` 的 `listUnsubscribeHeaders()`（RFC 8058 一鍵退訂，目標是 `/api/unsubscribe/one-click`）。

### 用 Resend 群發

D1 是訂閱名單的唯一來源；確認後的訂閱者同步成 Resend 聯絡人（中、英各一個 segment），用 Resend 行銷方案（以聯絡人數計費）寄 broadcast。

1. 在 Resend 驗證寄件網域 `dnplus.dev`（寄件人 `ginseng@dnplus.dev`），建立兩個 segment，把 id 填入 `wrangler.jsonc` 的 `RESEND_SEGMENT_ZH_TW`、`RESEND_SEGMENT_EN`。
2. `pnpm exec wrangler secret put RESEND_API_KEY`（需要 contacts 與 broadcasts 權限）。
3. 在 Resend 建 webhook 指向 `https://<網域>/api/webhooks/resend`，勾選 `contact.updated` 與 `email.complained`，把 signing secret 存成 `RESEND_WEBHOOK_SECRET`。在 Resend 退訂或檢舉垃圾信的人，會同步改成本站退訂。
4. `pnpm db:migrate:remote` 套用 `0004`，部署後到 `/studio` 按「同步名單」補同步既有訂閱者（每次 15 筆，可重按）。之後確認、退訂都會即時同步，失敗的留在待同步。
5. 寫電子報：在 `content/newsletters/<語系>/<slug>.md` 新增一期（格式同文章，路徑用站內相對路徑即可，寄出時會轉成絕對網址），部署後在 `/studio` 按「建立 Resend 草稿」。**本站只建草稿**，到 Resend 寄測試信、確認後再發送。信尾自動帶網頁版連結與 Resend 退訂連結。
   - 信件版型在 `lib/email-layout.ts`（電子報與確認信共用）：深綠頁首放吉祥物頭像與黃色招牌、小標是綠色貼紙、引言是蜜桃色左線、頁尾有社群與產品連結，支援深色模式與窄螢幕，用 table 排版讓 Outlook 也不跑版。
   - 內文裡**單獨一行的 YouTube 連結**會變成「縮圖＋看影片按鈕」的卡片；寫成 `[標題](https://www.youtube.com/watch?v=…)` 會把標題放在卡片上。

後台 CSV 匯出仍含語言、退訂網址與一鍵退訂網址。

### 其他產品的電子報訂閱（PA Cafe）

`POST /api/partner/newsletter` 給人蔘 Try Catch 的其他產品用，以共用密鑰 `NEWSLETTER_PARTNER_SECRET`（`wrangler secret put`，兩邊設同一個值）簽章，規格見 `lib/partner-auth.ts` 與路由註解。`action` 為 `status`、`subscribe`（需附同意版本與文字）或 `unsubscribe`，回傳該信箱目前的訂閱狀態。產品登入已驗證信箱，所以直接生效、不寄確認信；`source` 記為產品名稱，語言 zh-* 對應中文版，其餘對應英文版。歷期電子報放在 `content/newsletters/<語系>/<slug>.md`（格式同文章），顯示於 `/newsletter`。

API 錯誤訊息依表單送出的 `X-Site-Locale` 回傳中文或英文（`lib/messages.ts`）；隱私說明有 `/privacy` 與 `/en/privacy`。

## 視覺識別

網站與 [PA Cafe](https://pacafe.dnplus.dev) 及 ARS EP078 的 D 版「活潑咖啡廳」對齊：森林綠 `#263f35`、奶油底 `#fff4e2`、蜜桃 `#f6a77c`，搭配點點外框、貼紙標籤與實心偏移陰影。影片、合作表單、訂閱與管理功能沿用既有實作。

D 版色票與字型依據 ARS 的 [視覺規格](https://github.com/dnplus/agentic-remotion-studio/blob/7683be68b314d60695af3835407361e44667168f/docs/visual.md)（commit `7683be68`）。Nunito Sans Latin variable WOFF2 沿用同一份模板資產，授權見 `public/fonts/OFL-NunitoSans.txt`。

## 原始來源

- Sites project：`appgprj_6ac5de3556c88191bb95c89d5d6fcbfd`
- 下載來源 commit：`49480b65c5bf6c3d23bd9bb89901f7e5b140feed`
- 下載日期：2026-10-07
- 原網站：https://ginseng-try-catch.dnplus.chatgpt.site
- YouTube：https://www.youtube.com/@GinsengTryCatch
- Threads：https://www.threads.com/@ginsengtrycatch
- Instagram：https://www.instagram.com/ginsengtrycatch/
- PA Cafe：https://pacafe.dnplus.dev
- Genio One：https://genio.sh

原始吉祥物與人物剪影保留；影片區使用 YouTube 影片縮圖。

參考：[Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/)、[D1 migrations](https://developers.cloudflare.com/d1/reference/migrations/)、[Access JWT 驗證](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/)。

### 合作表單通知

合作表單先保存至 D1，再使用 Cloudflare `CONTACT_EMAIL` binding 寄送通知至 `dnplus@mail.grokbot.com`。寄件人為已啟用 Email Sending 的 `ginseng@dnplus.dev`，Reply-To 為訪客留下的 Email；binding 限制寄件人及收件人。後台顯示 Cloudflare 已接受、失敗或尚未確認，接受寄送不代表已送達收件匣。通知失敗時需求仍保留，請從後台處理。

部署前套用 D1 migrations。`dnplus.dev` 寄信網域及 DNS 已於 2026-10-19 透過 API 確認 ready。部署必須使用該網域所屬 Cloudflare 帳號。未啟用 remote binding，本機開發僅模擬寄送，不會寄給 GrokBot；電子報寄送仍未串接。
