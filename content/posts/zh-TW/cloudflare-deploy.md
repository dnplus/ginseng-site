---
title: "【技術白話課】AI 寫完的網站怎麼上線？從第一個資料夾、Git、GitHub 到 Cloudflare 自動部署"
date: 2026-12-26
summary: "同一張聖誕卡，電腦打得開，傳到手機卻看不到。從選對 Claude 的工作目錄開始，學會留下能還原的版本、拿到朋友打得開的網址，再讓 GitHub 擋下會把收件人讀錯的更新。"
cover: /blog/cloudflare-deploy/cover.jpg
youtube: SN2UkYnQEU8
tags: [技術白話課, Vibe Coding, Claude Code, Git, GitHub Actions, Cloudflare]
---

我寫了一張聖誕卡給小安，按「複製此卡連結」，開個新分頁，翻到背面。

「給小安。」好，沒問題。那我把這個網址傳到手機上呢？

欸，連咖啡館都不見了。

如果你請 Claude 幫你做網站，拿到的網址開頭是 `localhost`，也可以自己試試看。這個字的意思是「我自己」。在電腦上開，瀏覽器去找這台電腦。換到手機上開，它就去找手機自己。你的網站還在電腦上啊！

要讓朋友隨時打得開，得找一台你關了電腦還會繼續提供網頁的主機，把網站放上去。這個動作就叫**部署**。

![從電腦直接把網站送到 Cloudflare，朋友用手機開網址。也可以日後再接上 GitHub。](/blog/cloudflare-deploy/route.jpg)

## 卡片明明已經能分享，幹嘛再部署一次？

先玩一下我用 ChatGPT Sites 做的[〈雪夜留燈〉](https://snowlight-cafe-noel-26.dnplus.chatgpt.site/)。用手指拖一拖，燙金會反光。點一下星星，咖啡館就亮了。想自己做一張，可以看[這張卡的製作過程](/blog/christmas-foil-card)。

如果你今天晚上就要寄卡片，用上面那個網站寫一張，複製連結，收工。連 Cloudflare 帳號都不用辦。

我想多做一件事。假設我把卡片寄出去了，隔天又手癢，想請 AI 把燙金換成燙銀。改完很漂亮，但是小安打開昨天那封信，背面變成「給老朋友」。

**我希望在小安看到之前，就有人替我翻過來看一眼。**

所以這次我拿同一張卡，示範怎麼用自己的 Cloudflare 帳號，連「哪一版能上線」也一起管。

**剛才那個網址是給你玩卡片的。要跟著部署，先準備一份你有權使用的網站原始檔。** 如果網站是你自己用 ChatGPT Sites 做的，可以[請 Codex 匯出原始碼](https://help.openai.com/en/articles/20001339-creating-and-using-chatgpt-sites)。已經有專案檔案的人，直接拿自己的來。

## Claude 問你要開哪個資料夾，這題自己選

前幾天我在 Threads 開玩笑，想把 Claude 的 Token 燒完，關鍵字是「工作樹」。有個讀者說他一秒就被拒絕了。AI 看了一下，這裡連 Git 專案都沒有。

我看了一下，欸，怎麼開的是整個家目錄？

打開 Finder 或檔案總管，找到以你使用者名稱命名的那一層。桌面、文件、下載通常都在裡面。**專案可以放在家目錄底下，開給 Claude 的時候，再往裡面點兩層。**

![把聖誕卡獨立放進 Projects 裡的 christmas-card，只開最後這一層。](/blog/cloudflare-deploy/folder.jpg)

我會自己建一個 `Projects`，在裡面再建 `christmas-card`。名字隨你取。回到 Claude Desktop，選 Code、本機、開啟資料夾，選到 `christmas-card` 才按確認。這就是 Claude 開始找檔案、跑指令的工作目錄。

為什麼要分這麼細？假設你說「舊版都幫我清掉」，你心裡想的是前幾版卡片。可是你剛剛開給它的範圍，連桌面上的合約舊版也在裡面。

[Claude Code 的指令沙盒](https://code.claude.com/docs/en/sandboxing)開啟後，會限制指令能讀寫的位置。預設可寫的範圍通常包含工作目錄和底下的檔案。選得越大，能改的東西就越多。至於某個操作要不要問你、會不會被自動審查擋下來，還要看[權限設定](https://code.claude.com/docs/en/permissions)。只開一個專案也不保證其他地方一概讀不到。

**已經做了一半，檔案還在桌面怎麼辦？** 先開桌面上那個專案資料夾，請 Claude 幫你搬家。

> 把目前這個網站複製到我家目錄下的 Projects/christmas-card，保留原件。目標位置如果已經有東西就先停。有 .gitignore 也要一起帶過去。有 Git 的話，保留版本紀錄和還沒存進版本的修改。遇到金鑰或寫死舊路徑的設定，告訴我要另外處理什麼，不要把金鑰印出來。

搬好後，用 Claude 開新位置。我會請它確認這裡找得到 `public/index.html`。如果中間又多包了一層 `christmas-card`，先把工作目錄選對。原件先留著，等新位置的卡片跑起來、星星點得亮，再決定怎麼處理。

## 把目標講給 Claude 聽，讓它開工具清單

> 我要把這個網站部署到自己的 Cloudflare 帳號。請先看專案原本怎麼跑，檢查這台電腦缺什麼。告訴我哪些只會裝在專案裡，哪些會改到整台電腦。等我確認後再準備環境，開本機預覽給我看，先不要上線。

用自己的網站跟做，記得多問一句，「我的網站要先打包嗎？最後該把哪個資料夾送上去？」這張卡用 `public`，你的網站可能要打包後才會多出一個 `dist`。再挑一件訪客真的會做的事。像作品集，我會點開第二件作品，看看放大的照片有沒有對上。等一下就請 Claude 替你檢查這件事。

以這張卡來說，插畫、反光效果、寫信的程式全包在 `public/index.html` 裡。朋友用瀏覽器就能看。我這邊要把它送上 Cloudflare，才用到部署工具 Wrangler。這次用 Node.js 執行 Wrangler，用 npm 安裝套件、用 npx 叫它來跑。換個專案，工具清單可能就不一樣了。

[Cloudflare 的 Claude Code 外掛](https://developers.cloudflare.com/agent-setup/claude-code/)可以幫 Claude 查做法，沒裝也可以部署。登入帳號、決定哪些東西能公開，還是得自己來。

## 先存一版，還是先拿網址？

![Git 在本機留版本，GitHub 可存私人副本，Cloudflare 提供公開網站，Actions 負責自動更新。](/blog/cloudflare-deploy/choices.jpg)

我自己會先存一版。你如果趕著寄卡片，可以直接跳到下一節。第一次部署，電腦就能直接把網站送上 Cloudflare。

裝好 Git，打開昨天的網站，找得到昨天的版本嗎？要看你昨天有沒有請它記下來。Git 用來放版本紀錄的地方，叫做版本庫，英文是 repository，常縮寫成 repo。

> 幫我查這個資料夾有沒有用 Git，從哪一層開始管。如果是這個專案自己的版本庫就沿用，上層已經在管就先停下來告訴我。完全沒有的話，在這裡初始化 Git，主要分支叫 main。列出第一版準備存哪些檔案，先別上傳。

看一下清單，有沒有私人文件、密碼或金鑰？請它把不該追蹤的檔案排除。確認後，跟它說「把剛才確認的檔案存成第一版，叫做『雪夜留燈，可以寫信和讀信』，給我版本編號。」

這樣存一版，叫做一次 **Commit**。哪天改壞了，你可以指定「幫我比較現在的首頁跟那一版差在哪裡」，只還原需要的部分。至於開頭講的工作樹，等你想同時開兩份專案、各做不同的修改再來玩，今天一份就夠了。

## 第一次上線，拿自己的手機當小安

準備一個[Cloudflare 帳號](https://dash.cloudflare.com/sign-up)，完成信箱驗證。登入和授權的畫面自己看，尤其有公司和個人兩個帳號的人，先看清楚你選了哪一個。

> 幫我準備部署到 Cloudflare Workers。這張卡只公開 public 裡的檔案，Worker 名稱用 christmas-card。同名網站已經存在就先停。需要我登入時叫我。先跑部署預演，告訴我目標帳號、網站名稱和準備公開哪些檔案。

Worker 在這裡負責把[網頁檔案送給訪客](https://developers.cloudflare.com/workers/static-assets/)。預演成功代表能打包，網站還沒上線。確定這些檔案都可以給別人看，再說「好，請部署，給我公開網址。」

第一次用 [workers.dev](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/)，Cloudflare 可能還會請你幫帳號取一個子網域。剛才不是取過名字了嗎？看網址就懂了。假設網址是 `christmas-card.snow-cafe.workers.dev`，前面的 `christmas-card` 是這個 Worker 的名字，`snow-cafe` 才是這個帳號的子網域。

接著做一件很容易漏掉的事。**到剛拿到的公開網址，重新寫一張卡。** 你剛剛在電腦上複製的舊連結，開頭還是 localhost。

收件人填小安，按「複製此卡連結」，整串傳到手機。關掉電腦上的預覽，手機關掉 Wi-Fi，改用行動網路，打開連結，翻面讀信。

如果卡片打得開，名字卻不對，先看一下網址尾巴。這張卡把收件人、祝福和署名放在 `#post=` 後面。只複製網站首頁，當然只看得到預設的信。這也解釋了為什麼整張卡用不到資料庫，以及為什麼**拿到完整連結的人也能讀信**。練習用暱稱就好。

## 程式放私人 GitHub，朋友照樣能看公開網站

卡片已經寄出去了。你擔心哪天硬碟壞掉，連 Git 紀錄一起不見，這時候可以在 GitHub 多留一份。

前面跳過 Git 的人，先回到「先存一版，還是先拿網址？」那一節，初始化版本庫、做完第一次 Commit，再開 GitHub Desktop。

舊專案先問 Claude，「這個專案原本會推到哪個遠端版本庫？主要分支叫什麼？過去的版本有沒有不適合上傳的檔案？只報檔名和位置。」今天刪掉的檔案，昨天那一版可能還留著。看到公司的遠端位置或不該上傳的紀錄，先停下來釐清。

確定是自己的專案，還沒放上 GitHub，就可以請 Claude 帶你上傳。

> 帶我用 GitHub Desktop 加入這個現有的本機版本庫，發布到我的個人帳號，設成私人。完成後幫我核對 GitHub 上的最新版本和本機是不是同一筆。

看到 Publish 的時候，確認帳號，勾著 [Keep this code private](https://docs.github.com/en/desktop/adding-and-cloning-repositories/adding-an-existing-project-to-github-using-github-desktop)。上傳後，在 GitHub 上找一下專案名稱旁邊的 **Private**。以後存完 Commit，還要做一次 **Push**，才會把新版本送過去。沒存進版本的檔案也不會跟著過去。

小安拿到的是 Cloudflare 的網址。他不需要 GitHub 帳號，照樣能看卡片。當然，送到他瀏覽器裡的 HTML 和 JavaScript，他也看得到。私人版本庫保護不了你寫在網頁裡的密碼。

## 讓 GitHub 替我翻一次卡片

現在假設我真的把燙金改成燙銀，存了一版，推到 GitHub。小安重新整理，還是金色。為什麼？

因為我們剛才只交代 GitHub 收下新版本，還沒交代它接下來要幹嘛。

先請 Claude 查一下，GitHub 或 Cloudflare 有沒有在收到新版時自動部署。已經有 `deploy.yml` 就先看它做了什麼，能沿用就沿用。要是另一條流程不用檢查就能直接上線，這邊擋下來也沒用。

我這個新專案的主要分支叫 `main`，舊專案用剛才查到的名稱。這張卡的規矩，我會這樣講。

> 請設定 GitHub Actions。每次推到主要分支 main，就用瀏覽器寫一張給小安的卡，按「翻面預覽」，讀取這時候網址列裡的完整連結。換一個全新的瀏覽器工作階段打開它，翻面確認收件人是小安。測試和部署預演都通過，才更新剛才那個 Cloudflare 網站。只有最後的部署步驟可以取得部署金鑰。

為什麼要換一個瀏覽器？我在表單裡打了小安，畫面上當然有小安。朋友拿到的只有一串網址。我要知道的是，光靠那串網址，他能不能把名字讀回來。

![同一封信，程式沒讀到連結時會顯示預設的老朋友，正確讀取時才會出現小安。](/blog/cloudflare-deploy/recipient.jpg)

我在本機故意把辨認 `#post=` 的兩個字母對調。咖啡館照樣亮，卡片也翻得過去。測試一讀背面，抓到了，「給老朋友」。

這就是我會留下來的那個檢查。影片裡的雲端流程用示範畫面說明，本機讀錯收件人的結果則是實際跑出來的。

還差一件事。剛才在我的電腦部署，瀏覽器跳出來，我可以自己按同意。換成 GitHub 的電腦，誰去按？

請 Claude 帶你在練習帳號[建立部署用的 API Token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/)，確認範圍只涵蓋需要的帳號和權限。到該 GitHub 專案的 Settings → Secrets and variables → Actions，自己新增兩筆 [Actions Secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets)。

- `CLOUDFLARE_ACCOUNT_ID` 填剛才部署網站的 Cloudflare 帳號編號。
- `CLOUDFLARE_API_TOKEN` 填剛才建立的部署金鑰。Claude 只需要知道欄位名稱，金鑰不要貼進對話或寫進程式。

這次新增的流程放在 `.github/workflows/deploy.yml`。確認接到同一個 Worker，存一版再推上去。第一次到 GitHub 的 Actions 看它跑完，最後拿原來的手機連結再翻一次。

![推送後自動檢查，通過才部署。檢查失敗，朋友繼續看到原來的網站。](/blog/cloudflare-deploy/checks.jpg)

每次推到 main 就自動檢查，是這次做的 **CI（持續整合）**。通過後自動上線，這段叫**持續部署**。照這個設定，讀成「老朋友」的那一版會留在 GitHub，部署那一步直接跳過。小安手上那封信還是用原來的程式開。

那如果我一開始就把小安打成小明呢？

小安就會收到一封寫給小明的信啊。程式很忠實地把我填錯的名字讀回來了。

所以今天晚上要寄卡片，我還是會自己拿手機，翻過來看一眼。
