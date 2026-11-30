# 人體股份有限公司（Body Inc.）

<img src="assets/brand/logo-lockup.png" alt="人體股份有限公司 Body Inc. 標誌" width="600">

國立臺灣師範大學「遊戲程式設計」（115-1）第七組的期末專題。玩家扮演資工系大三生小晨身體裡的營運長，走進各器官的世界探索、解謎並以文具進行輕戰鬥，對抗名為「速效顧問集團」的壞習慣，讓小晨撐到期末考。每個器官世界的核心機制就是該器官的生理知識，以職場諷刺的笑點包裝衛教，目標玩家是大學生。遊戲以 Phaser 3 開發，地圖以 Tiled 編輯。

2026-10-23 起，設計由管理模擬（拖曳血球代幣調度部門）轉為俯視角探索冒險，設計文件已改為第二版；`sim/` 裡的代幣模型與 `docs/specs/` 的部分內容屬於舊設計，哪些部分仍可沿用見設計文件第 17 節。

遊戲可以線上試玩：https://115-1-ntnu-game-programming-pols.github.io/body-inc/ ，每次合併到 `main` 並通過檢查後自動部署。目前從標題畫面的新遊戲開始，序章、大腦章、胃章、期中考與肝臟章依序銜接，另有十天的學期模式（含大腦與肝臟的巡視房間、證據牆與結算報告）、音樂與音效、字幕與輔助選項。房間與角色多半還是灰盒佔位美術。設計文件規劃的免疫章、腸道章與終章不在這次發表範圍（見設計文件 14.1 節）。架構見 `docs/architecture.md`，施工規劃與進度紀錄見 `docs/build-plan.md`。

## 怎麼玩

用鍵盤與滑鼠。WASD 移動，J 或滑鼠左鍵用釘書機攻擊（按住連射），空白鍵或 K 閃身，E 或 Enter 與人對話、撿東西，R 或滑鼠中鍵用駁回印章，F 或滾輪換文具，L 或滑鼠右鍵用夥伴技能（只有大腦章的董事長畫大餅與胃章的物流主任強制卸貨，其他章按了沒有作用），Tab 開員工手冊，Esc 暫停。進度存在這台瀏覽器裡，換瀏覽器或清除網站資料就不見。遊戲裡的名詞：營運長是玩家；幹勁是營運長的生命，畫面上以愛心表示；駁回量表充滿後可以用駁回印章；打卡機是存檔點；彈性工時是 Esc 選單裡的輔助選項。

標題畫面另有不顯示在選單上的展示快捷鍵，一律進發表模式：F2 大腦章晚上 8 點的開放辦公區，F3 大腦章卡費因 Boss 斷電的瞬間，F4 肝臟章開場，F9 學期模式的示範存檔，F10 預先產生的倒閉調查報告。回到標題畫面即還原。

## 資料夾內容

| 路徑 | 內容 |
| --- | --- |
| `src/` | 遊戲程式：規則層 `core/`、轉接層 `app/`、畫面層 `view/`（見下方「遊戲程式」） |
| `content/` | 遊戲內容的 JSON（參數、標籤、敵人、Boss、章節、考試、卡牌組、音效配方、回饋對應）、`strings/` 的中文字串與 `dialogue/` 的對話 CSV，由 `content/schema/` 檢查 |
| `public/assets/` | 遊戲載入的素材：地圖（`maps/<章節>/*.tmj`）、圖集、圖塊集、立繪、道具、字型子集、音樂，與登記它們的 `manifest.json` |
| `tools/` | 檢查與產生腳本：`check-*.ts` 是 `npm run check` 的各項檢查，`maps/`、`art/`、`fonts/`、`content/`、`audio/`、`perf/` 是產生與量測工具 |
| `test/` | 單元測試與重播測試，`fixtures/` 是必須讓檢查失敗的壞檔案 |
| `art-src/` | 美術原稿：色盤、草稿，與 AI 生成素材的提示詞和挑選紀錄 |
| `docs/design-doc.md` | 遊戲設計文件（正本） |
| `docs/architecture.md`、`docs/build-plan.md` | 軟體架構與施工規劃，後者含依日期記下的進度 |
| `docs/art-direction.md` | 美術指南：渲染架構、色票、視覺語法、角色與環境規格、介面與特效、AI 使用規範、素材清單與交付批次 |
| `docs/art/`、`docs/perf/`、`docs/reviews/` | 素材授權登記表 `asset-license.csv`、冷啟動量測 `cold-start.md`、規則層數值審查 `rules-numbers.md` |
| `docs/authoring/` | 給做房間與寫對話的組員：房間範本怎麼用、各物件類別怎麼填、章節怎麼串接、對話 CSV 的欄位、結算報告的句型庫 |
| `docs/audio/` | 音效與音樂的 cue 表：每個聲音在哪裡響、三級預警與字幕、音量與響度校準、音樂的重建方式 |
| `docs/specs/` | 設計文件的三份附錄：內容規格、玩家體驗流程與文案規格（兩者屬舊設計，部分可沿用）、衛教查證表（仍有效） |
| `docs/site/` | 把設計文件與附錄轉成網頁閱讀版的腳本與模板 |
| `sim/` | 數值模擬程式（Node.js），用來驗證數值是否傳達正確的衛教訊息；代幣與危機模型屬舊設計，需依設計文件第 9.6 節重新模擬，`sim/semester/` 的學期模擬則直接跑 `src/core` |
| `slides/proposal/` | 期中提案簡報（10/19）的原始檔 |
| `prototypes/feasibility/` | 可行性審查時的原型：因果追溯、p5.js 粒子與代幣拖曳、中文斷行測試 |
| `assets/organs/` | 器官員工插圖（江兆耘以 AI 生成並挑選，見 `art-src/ai/log/organs-legacy.json`），去背後縮為 512px；檔名為「器官-狀態」，狀態有 base、normal、warning、quit（肌肉目前缺 base） |
| `assets/brand/` | 團隊標誌：方形圖示 `badge-1024.png` 與橫式標誌 `logo-lockup.png`（皆為透明背景）。底稿由 Google Gemini 生成，生成圖的仿中文印文已換成「人體公司」，並調整構圖與去背 |

附錄與設計文件本文不一致時，以本文為準；已知差異列在設計文件的「附錄」一節。

## 遊戲程式

需要 Node.js 22.18 以上（直接執行 `.ts` 工具腳本）。`npm run verify` 另外需要 Python 3.12 與 `pip install pillow numpy scipy fonttools brotli`，因為它會跑 CI 的 `art-checks` 工作裡的同一批 Python 腳本（`check:art`，`test/ci-checks.test.ts` 保證兩邊清單一致）。在專案根目錄執行：

```
npm install
npm run dev          # 開發伺服器，標題畫面選新遊戲或繼續；WASD 移動、J 或左鍵釘書機（按住連射）、空白或 K 閃身、R 或中鍵駁回印章、F 或滾輪依序換文具（拿公文夾時按住攻擊鍵格擋；拿螢光筆時點按畫線，按住畫圈標記，標記期間釘書機與公文夾傷害加倍；螢光筆只在肝臟章取得）、L 或右鍵夥伴技能（只在有夥伴的章節有作用）、E 或 Enter 互動、Tab 員工手冊、Esc 暫停選單（員工手冊、文字大小、音樂與音效音量、回標題，以及「彈性工時」頁的遊戲速度 100／80／70% 和七項輔助：受到傷害減半、幹勁不會歸零、閃身自動完美、攻擊改為切換式、關閉鏡頭震動、減少閃光、預警音效加字幕）、F1 顯示碰撞框
npm run verify       # 型別檢查、測試、邊界與地圖檢查、素材與字型的 Python 檢查、建置，提交前必跑
npm run check:art    # 只跑 CI 的 Python 檢查（素材授權、色盤、圖塊、manifest 標籤、字型）
node tools/maps/make-greybox.ts         # 重新產生灰盒測試房間
node tools/maps/make-brain-corridor.ts  # 重新產生灰盒大腦走廊（狀態變體範例）
node tools/maps/make-caffeine-arena.ts  # 重新產生咖啡因 Boss 灰盒場地
node tools/maps/make-rest-room.ts       # 重新產生灰盒休息室（打卡機、午睡與就寢的床、NPC）
node tools/maps/make-lock-rooms.ts      # 重新產生門鎖示範的灰盒大廳、檔案室、儲藏室與裝卸區（時段鎖、條件鎖、鑰匙鎖、道具、推箱與輸送帶）
node tools/maps/make-prologue.ts        # 重新產生灰盒序章（第一章範本：調度口、血糖、駁回印章、下班打卡）
node tools/maps/make-brain.ts           # 重新產生灰盒大腦章（咖啡機時段鎖、公文夾教學、腺苷辦公區、手機精、咖啡因 Boss、就寢門）
node tools/maps/make-liver.ts           # 重新產生灰盒肝臟章（產線、酒精桶、乙醛箱與紅霧、肝醣倉庫、急救）
node tools/maps/make-midterm.ts         # 重新產生灰盒期中考章（大廳、考場、考後的走廊）
node tools/maps/make-patrol.ts          # 重新產生大腦與肝臟的巡視房間（入口、兩間關卡房、核心房，由西向東）
node tools/maps/make-wall.ts            # 重新產生證據牆（沒有門也沒有敵人，只有貼證據的格子和通往報告桌的路）
node tools/maps/make-room-template.ts   # 重新產生給內容組複製的房間範本
```

程式分成規則層 `src/core/`（純 TypeScript，可在 Node 執行，不得引用 Phaser 或瀏覽器）、轉接層 `src/app/` 與畫面層 `src/view/`，規則見 `docs/architecture.md`。違反分層的程式碼會讓 `npm run typecheck` 或 `npm run check` 失敗。合併到 `main` 時，GitHub Actions 會跑同一套檢查與美術檢查，通過後部署到 GitHub Pages。

標題畫面的「學期模式（十天一局）」可以直接玩十天的學期：早晨規劃、事件、電梯選層、夜間結算，到期中與期末考結果為止。大腦與肝臟兩層的巡視在房間裡玩（房間由 `tools/maps/make-patrol.ts` 產生，放在 `public/assets/maps/patrol-brain/` 與 `patrol-liver/`），評等看房間裡的目標與受擊；其餘樓層還沒有房間，評等由抽象的技術值抽出。巡視中按 Esc 等於放棄，算巡視失敗，不會減負荷也拿不到福利卡；評等過的巡視讓人從福利卡挑一張，留到學期結束。結算報告前會先走一趟證據牆（`public/assets/maps/wall/`），打完一個及格的學期後另有年終檢討牆。每天早上會存檔，標題畫面的「繼續學期」從最後一個早晨接著玩。打完第一個學期（教學學期）之後，新學期會先進選課畫面，從開放的五張課程卡選 4 到 6 張，學分合計影響期中期末門檻與學期評價。發表用的示範存檔（教學學期第 4 天早上）在標題畫面按 F9 載入，同時開啟發表模式（文字 1.25 倍、選項標 A、B、C 方便台下舉手），回到標題畫面即還原。夜裡被送急診時，日結算後會接著顯示停業整頓通知或倒閉調查報告（公文版面，可翻頁，並解鎖對應的手冊頁）。開發版可用 `?seed=1&bbq=2,3,4` 指定種子與聚餐日，不必碰運氣就能玩到急診。規則層的入口是 `src/core/semester/interactive.ts` 的 `advanceDay`，它與 `sim/semester.ts` 的模擬走同一套 `playDay`。

畫面上的文字一律用 `src/view/text/fonts.ts` 的 `addText` 建立，中文字串放在 `content/strings/zh-TW.json`。Boot 會等字型載入完遊戲可能用到的每個字才開始；開發版遇到字表外的字或字型還沒載完就建立文字，會直接報錯。要模擬網路慢的冷啟動，在網址加上 `?fontDelay=4000`。字型是自架的子集（`public/assets/fonts/`，由 `python tools/fonts/build_fonts.py` 產生，需要 `pip install fonttools brotli`），只收錄這些字；內容用了子集裡沒有的字時，`npm run check` 會報錯，重新產生字型即可。玩家取的宿主名字若有字表外的常用字，遊戲會在當下載入對應的小切片。冷啟動的量測方法與結果見 `docs/perf/cold-start.md`。

存檔透過 `src/app/storage.ts` 讀寫 `localStorage`（鍵名 `hbc.v1.*`），任何失敗都只在畫面左下角顯示提示，不會讓遊戲停下。存檔格式改版時，要在 `src/core/save/slots.ts` 調高版本並補上遷移函式，否則測試會失敗。開發版可在網址加上 `?storage=blocked` 或 `?storage=full` 模擬寫入失敗。

開發版可用網址跳過標題畫面，直接進指定的房間並指定進房時的狀態標籤，例如 `?room=greybox/brain-corridor&tags=sleep_debt:2,breakfast`：`room` 是 `public/assets/maps/` 下的「資料夾/檔名」，`tags` 的數值標籤寫成 `名稱:數值`、布林標籤只寫名稱。在外層卡牌（P1）完成前，這是看狀態變體的唯一方式。`sleep_debt` 也決定董事長精神係數 P，進而影響駁回量表的充能速度。`halves=2` 讓營運長只剩兩個半顆心，方便測試強制下班。加上 `gauge=100` 會以滿格的駁回量表開始，不必先打中 125 發釘書針就能試印章。`?room=greybox/caffeine-arena&gauge=100` 是續杯經理卡費因的 Boss 戰，在他舉起提案書時蓋章可以駁回提案；灰盒測試房間裡有推銷員、傳單手與腺苷各一。正式版忽略這些參數。

### 編輯地圖

做房間與寫對話的步驟、各物件類別怎麼填，見 [`docs/authoring/rooms-and-dialogue.md`](docs/authoring/rooms-and-dialogue.md)；新房間從 `public/assets/maps/_template/` 複製。以下是給程式組的重點。

用 Tiled 開啟專案根目錄的 `body-inc.tiled-project`，物件類別（Spawn、NPC、Door 等）與地圖屬性會以下拉選單出現。地圖放在 `public/assets/maps/<章節>/*.tmj`，同一個資料夾視為同一章。狀態變體做成名稱以 `variant:` 開頭的群組圖層，類別選 Variant 並填 `when` 條件式；進房時條件成立才會出現，房間裡標籤再變也不會即時切換。群組內的 `objects` 物件圖層放 Spawn 等玩法物件，`props` 物件圖層放道具：道具是從道具圖塊集（圖片集合，指向 `public/assets/props/*.png`）拖曳的圖塊物件，遊戲以同名的場景圖集影格畫出。變體內的圖塊圖層目前不會畫出，地圖檢查會報錯。範例見 `public/assets/maps/greybox/brain-corridor.tmj`。條件式只能用 `content/tags.json` 中的標籤與 `mod.` 開頭的修飾器。提交前執行 `node tools/check-maps.ts`，錯誤會以中文列出檔名與物件編號。新增敵人種類（`content/enemies.json`）後要重跑 `node tools/maps/make-tiled-project.ts` 更新下拉選單。

### 章節、打卡機與存檔

一個地圖資料夾是一章，章內房間怎麼接在一起寫在 `content/chapters/<章>.json`：每個 `links` 項目把兩扇名字對得上的門（Tiled 物件的 Name 欄）接起來，兩端 socket 必須相對。`node tools/check-maps.ts` 檢查兩端存在、socket 相對、沒有接兩次、沒有接去哪裡卻打得開的門、全章從起點可達、每間房有 PlayerStart、走過門後不會站在牆裡。新章節還要登記在 `src/app/content.ts` 的 `CHAPTER_FILES`，Boot 才會載入它的房間，漏掉時 `npm test` 會失敗。門鎖的規則都在 `src/core/rooms/locks.ts`：`switch` 鎖由同房的 Switch 打開（拉桿的狀態存在 `Run.switches`，打卡時寫進存檔），`clock` 與 `resource` 鎖由章節每一刻依時鐘與標籤判斷後交給房間；`key` 鎖在同房的同名道具被撿起後打開，`lockParam` 留空時永遠不開，是「這扇門暫時不用」的寫法；調度口（Port）收滿箱子後也算打開的開關。`variant:` 圖層裡的門無法串接，`lock` 必須是 `key`。各種鎖的寫法見製作說明。

房間之間的狀態由 `src/core/chapter/` 管：標籤、章內時鐘、血量與駁回量表、用掉的一次性觸發點、最近的打卡機。Trigger 的 `checkpoint` 是打卡機，存檔寫進 `hbc.v1.story`；強制下班會回到最近的打卡機，已用掉的觸發點保留，標籤與時鐘回到打卡時的狀態，黏身的腺苷層數跟著回來（只有睡覺會清），打卡之後用掉的午睡沙發隨時鐘還原而恢復可用。腺苷也會跟著過門，只有睡覺清得掉。午睡沙發（Bed 的 `nap`）每張只能用一次；就寢門（`sleep`）條件成立時，或踩到 `end` 類的 Trigger 時，結束這一章；章節檔有 `next` 時接著翻章末卡（`OpeningScene` 的 closing 模式），把標籤與工具帶進下一章，並把進下一章的入口寫進存檔的 `entry`。章節檔的 `tools` 決定開場有沒有駁回印章與公文夾，沒有時由對話的 `grant:stamp`、`grant:folder` 交給營運長。NPC 與 `dialogue` 類的 Trigger 會開啟對話：對話開著時房間凍結，只有對話自己的輸入有效，狀態在 `ChapterState.dialogue`，所以對話和其他規則一樣可以重播。對話的寫法與檢查見上述製作說明；程式端的重點是讀檔與走法都在 `src/core/dialogue/`，標籤、時鐘與手冊頁的變動在 `src/core/chapter/talk.ts`，畫面在 `src/view/scenes/DialogueScene.ts`，說話者與版面登記在 `content/speakers.json`。`node tools/check-dialogue.ts` 已包含在 `npm run check`，`npm run check:release` 另外擋下 `fact` 還是 `pending` 的台詞。

學期原型第一次與第二次送急診時各會寫出一份報告（停業整頓通知與倒閉調查報告）。`src/core/report/` 從學期的因果紀錄找出這一局真正發生過的事，依 `content/report.json` 的句型庫合併、挑選最多五句、排進公文框架，文字在 `content/strings/zh-TW.json` 的 `report.*`。句型庫的寫法見 [`docs/authoring/reports.md`](docs/authoring/reports.md)。`node tools/check-reports.ts` 已包含在 `npm run check`，它讓所有玩家類型在五種學期情境下跑完整批，要求沒有任何一句落到通用句、每個句型鍵都至少被碰到一次。

### 編輯內容資料

`content/` 下的每個 JSON 檔都由 `content/schema/` 中對應的 schema 檢查，對應關係登記在 `tools/check-content.ts` 的 `RULES`。提交前執行 `node tools/check-content.ts`，會以中文列出檔名、欄位位置與問題，例如拼錯或多出的欄位。Boss 的招式與數值放在 `content/bosses/<id>.json`，每一招必須符合預警分級的長度，範圍招的有效時間不得超過閃身無敵幀，否則載入失敗。修改 schema 後要重跑 `node tools/content/make-content-types.ts`，重新產生程式使用的型別 `src/core/content/generated.ts`。

角色圖集由 `public/assets/atlases/index.json` 決定載入正式圖或佔位圖；加入正式圖集 `public/assets/atlases/<key>.json` 後須重跑 `python tools/art/make_placeholders.py` 更新索引。

## 數值模擬

需要 Node.js 22 以上。在 `sim/` 執行：

```
node check.js 500                 # 12 項教育預期檢查
node accept.js 1000               # 重玩性驗收（應變事件、機會事件、難度階梯）
node run.js 500 --extra --cards   # 各策略與各學期設定卡的詳細結果
node discriminate.js 500          # 鑑別力測試
node semester.ts 200              # 學期原型（新核心 core/semester）：場景 x 玩家類型 x 技術，檢查肝臟燈永遠不亮
```

前四項屬於舊的代幣模型。`semester.ts` 直接執行 `src/core/semester` 的規則，並用 `semesterProblems` 檢查每個模擬出的狀態，有任何違反就以非零狀態結束；它的場景與玩家類型放在 `sim/semester/`。

所有參數集中在 `content/params.json`，模擬與遊戲讀同一份檔案；每項參數在 `notes` 中標註來自設計文件（DOC）或暫時假設（ASSUME）。新增或改名參數時，要一併更新 `notes` 與 `content/schema/params.schema.json`，否則 `node tools/check-content.ts` 會失敗。調整數值後請重跑 `check.js` 與 `accept.js`，兩者都必須通過。最近一次的輸出存在 `sim/*_out.txt`。

## 網頁閱讀版

需要 Python 3 與套件 `markdown`（`pip install markdown`）。在專案根目錄執行：

```
python docs/site/build.py
```

輸出在 `docs/site/dist/`（不納入版本控制），本文為 `index.html`，三份附錄各一頁。頁面之間以 `./` 連回本文，部署時本文需放在網站根目錄。網頁版的版本日期寫在 `docs/site/template.html` 的 masthead，更新文件時一併修改。

## 提案簡報

`slides/proposal/deck.json` 記錄投影片順序，`slides/proposal/slides/*.html` 每張一個檔案，講稿寫在各檔的 `<aside>`。簡報採 Claude Slides 的投影片格式（固定 1920×1080 畫布、全部使用行內樣式），修改後需重新發布才會更新線上版本。投影片中的圖片以 `/_blob/<id>` 參照線上簡報的素材庫，離開線上簡報不會顯示；封面的標誌即 `assets/brand/badge-1024.png` 縮為 640px 後上傳的版本。

## 音樂與音效

遊戲的音效由程式在執行時合成，配方在 `content/audio.json`，沒有音效檔；每個聲音用在哪裡、字幕怎麼對應、響度怎麼校準，見 `docs/audio/cues.md`。音樂是下列十二首 Kevin MacLeod 的作品，依 Creative Commons Attribution 4.0 授權使用（https://creativecommons.org/licenses/by/4.0/）。檔案經過下列更動：轉成 MP3 並正規化到 -18 LUFS；Lobby Time、Comfortable Mystery、Local Forecast - Elevator、Zazie、I Can Feel it Coming、Raving Energy (faster)、Bet You Can 和 Dreamer 為了壓進每首 1.5 MB 的上限，另外降成單聲道並使用較低的位元率（48 至 56 kbps），音質比原曲差。旋律與編曲沒有更動。逐首的原檔出處與更動記在 `docs/art/asset-license.csv`。

- Lobby Time Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- Comfortable Mystery Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- Monkeys Spinning Monkeys Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- Quirky Dog Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- Run Amok Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- Easy Lemon Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- Local Forecast - Elevator Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- Zazie Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- Raving Energy (faster) Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- Bet You Can Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- Dreamer Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- I Can Feel it Coming Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/

## 組員

黃晨瑋（PM、技術負責）、楊成宇、王晨嬡、王欣媛、江兆耘、黃苡晴、劉哲瑋。分工見設計文件的「分工與時程」。
