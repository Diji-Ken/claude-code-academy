# Claude Academy 引き継ぎ書

> **作成日：** 2026-05-02
> **作成者：** 松岡哲平（Claude Code経由）
> **引き継ぎ先：** Codex（GPT-5.4）での継続作業向け

---

## 1. プロジェクト概要

### サイト名
**Claude Academy ─ Desktop AppでAIを仕事に活かす実践ガイド**

### 公開URL
- **本番：** https://claude-code-academy-six.vercel.app/
- **GitHub：** https://github.com/Diji-Ken/claude-code-academy

### ローカルパス
```
/Users/m/Workspace/mirai/00_knowledge/clients/丸橋さん/code/claude-code-academy/
```

### 一言で言うと
「Claude Desktop Appの Chat / Work / Code 3モードを使って、AIに不慣れな人でも30分で業務に活かせる状態になる」ことを目的とした、9章＋付録のコンテンツサイト。**外部依存ゼロの純粋HTML/CSS/JS構成**。

---

## 2. 制作背景（なぜ作ったか）

### 直接のきっかけ：2026-05-01 田中さんMTG
- 田中の弟さん（健介さん）経由で**上場企業の上層部**から相談あり
- その上層部は**Claude Code 月3万円プラン**を契約済みだが**使いこなせていない**
- 「教えてあげて」と依頼が来ている
- 健介さんは**ざっくりした性格・若い子嫌いタイプ**なので、マニュアルより**インパクト型の事例集**が刺さるという田中の見立て

### 戦略的背景
- 丸橋さんはエイムハイ株式会社を**フランチャイズで展開**しようとしている
- フランチャイズ加盟店向けの**標準教育教材**としても流用可能
- 個別案件ではなく、**全体監修ポジション**を松岡が獲得していく流れ
- 5/6（水）丸橋さん訪問時のデモ素材として活用予定

### コンテンツ素材の元ネタ
1. **LocaLink研修の文字起こし**（2026-03-07・約5時間分）
   - パス：`/Users/m/Workspace/mirai/00_knowledge/clients/LocaLink/meetings/2026-03-07_研修_transcript.md`
   - 内容：Cursor/Claude Codeの実践研修・現場での質問対応
2. **ビジサポ様 AIエージェント講習 議事録3〜7回**
   - パス：`/Users/m/Workspace/mirai/00_knowledge/clients/丸橋さん/meetings/`
   - 内容：API/MCP/Skills等の概念説明、Phase 0-9ロードマップ
3. **ビジサポ様 AIエージェントロードマップ**
   - パス：`/Users/m/Downloads/ビジサポ様_AIエージェントロードマップ.docx`
   - 内容：Phase 0-9の段階的導入計画

### リニューアルの経緯（重要）
**初版（2026-05-02 午前）：** Cursor + Claude Code（ターミナル）中心の構成で作成
↓
**ユーザーフィードバック：** 「2ヶ月前ぐらいの内容。今はClaude Desktop Appだけで十分。Chat/Work/Codeの3機能で全部できる」
↓
**現行版（2026-05-02 午後）：** **Claude Desktop App中心**に全面リニューアル

⚠️ **重要：** Codex側で更新する際は、**ターミナル/Cursor前提に戻さない**。Desktop App中心の方針を維持。

---

## 3. サイト構成・ファイル一覧

### ディレクトリ構造

```
claude-code-academy/
├── index.html              # トップページ（カリキュラム一覧）
├── chapter-1.html          # 第1章 Claudeの全体像
├── chapter-2.html          # 第2章 セットアップ
├── chapter-3.html          # 第3章 Chat/Work/Codeの基本
├── chapter-4.html          # 第4章 仕事を任せる15事例
├── chapter-5.html          # 第5章 業務システム連携
├── chapter-6.html          # 第6章 プロのコツ10選
├── chapter-7.html          # 第7章 料金プランの選び方
├── chapter-8.html          # 第8章 つまずきと解決法
├── chapter-9.html          # 第9章 活用ロードマップ
├── glossary.html           # 用語集
├── prompts.html            # プロンプト集（30+）
├── assets/
│   ├── styles.css          # 共通スタイル（1,237行）
│   ├── app.js              # 共通スクリプト
│   └── sidebar.html        # サイドバー（参考用・実際は各HTMLに直書き）
├── vercel.json             # Vercelデプロイ設定
├── README.md               # サイト概要・カスタマイズ方法
└── HANDOVER.md             # 本ファイル（引き継ぎ書）
```

### 各章の内容概要

| ファイル | タイトル | 主要トピック | 想定読了時間 |
|---------|---------|------------|------------|
| index.html | トップ | 3モード紹介・カリキュラム | - |
| chapter-1 | Claudeの全体像 | Desktop App / ChatGPT / Cursorの使い分け、なぜターミナル不要か | 20分 |
| chapter-2 | セットアップ | Desktop Appインストール・初期設定・3モード切替テスト | 30分 |
| chapter-3 | Chat/Work/Codeの基本 | 3モードの使い分け、Projects、Artifacts | 25分 |
| chapter-4 | 仕事を任せる15事例 | ファイル整理・データ処理・文書作成・調査・コンテンツ生成 | 40分 |
| chapter-5 | 業務システム連携 | Connectors（Gmail/Slack/Notion等）・カスタムMCP | 35分 |
| chapter-6 | プロのコツ10選 | 効率を10倍にする使い方 | 25分 |
| chapter-7 | 料金プランの選び方 | Free/Pro/Max $100/$200の使い分け、年間契約の罠 | 15分 |
| chapter-8 | つまずきと解決法 | Q&A 20問 | 20分 |
| chapter-9 | 活用ロードマップ | Phase 0-9の段階的導入、業界別ケース | 30分 |
| glossary | 用語集 | Claude Desktop App関連用語 | - |
| prompts | プロンプト集 | 30+テンプレート（モード明記） | - |

---

## 4. 技術スタック

### フロントエンド
- **HTML/CSS/JavaScript（純粋）**
- フレームワークなし
- 外部CDN/ライブラリ依存ゼロ
- ビルドプロセス不要

### デプロイ
- **Vercel**（静的ホスティング）
- GitHubにpushすると自動デプロイ
- カスタムドメイン未設定（vercel.appドメインのまま）

### Vercel設定（`vercel.json`）
- cleanUrls: true（`/chapter-1`でアクセス可能）
- セキュリティヘッダー（X-Content-Type-Options等）
- 静的アセットの長期キャッシュ

### 主な機能（JavaScript実装）
- ダーク/ライトモード切替（localStorage保存）
- サイドバー検索
- コードコピーボタン
- 進捗バー（読み進め）
- チェックリスト永続化（localStorage）
- モバイル対応サイドバー
- スクロールトップボタン
- タブ切替（一部ページ）

---

## 5. デプロイ・更新フロー

### GitHubアカウント
- **アカウント：** Diji-Ken
- **リポジトリ：** https://github.com/Diji-Ken/claude-code-academy
- **ブランチ：** main（直push）

### Vercelアカウント
- **チーム：** thrends
- **プロジェクト名：** claude-code-academy
- **本番URL：** https://claude-code-academy-six.vercel.app/

### 更新手順（推奨）

```bash
cd /Users/m/Workspace/mirai/00_knowledge/clients/丸橋さん/code/claude-code-academy

# ファイル編集後
git add .
git commit -m "update: 内容更新"
git push

# 自動でVercelに反映（30秒〜1分）
```

### 手動デプロイ（GitHub経由しない場合）

```bash
cd /Users/m/Workspace/mirai/00_knowledge/clients/丸橋さん/code/claude-code-academy
vercel --yes --prod --scope thrends
```

---

## 6. ブランドルール（重要）

### 命名規則
| 項目 | 正しい名称 | NG例 |
|------|----------|------|
| 法人名 | **エイムハイ株式会社** | デジタルツール研究所、アドマーケティング |
| 商品名 | **AIエージェント** または「Claude Academy」 | DX支援 |
| サイト名 | **Claude Academy** | Claude Code Academy（旧名） |

### 敬称ルール
- **先方クライアントの方は「様」付け**：優駕様、志馬様
- 松岡、田中は呼び捨てでOK（社内向け文書のみ）
- このサイトは外部公開なので、固有名詞は出さない方針

### 技術詳細の出し方
| 公開可 | 公開時に注意 | 公開NG |
|-------|------------|--------|
| 一般概念（API/MCP等） | 自社固有のシステム名 | 顧客の固有情報 |
| 公開SaaSの料金 | 内部運用情報 | APIキー・認証情報 |
| 業界一般動向 | 外注体制 | クライアント名（同意なし） |

詳細：`~/.claude/projects/-Users-m-Workspace-mirai/memory/maruhashi-business-rules.md`

---

## 7. デザイン仕様

### カラーパレット（CSS変数）

```css
:root {
  --primary: #0c111d;        /* テキスト主色（黒に近い濃紺） */
  --primary-light: #1a2032;
  --accent: #d97706;          /* メインアクセント（オレンジ） */
  --accent-light: #fbbf24;    /* 明るめアクセント */
  --bg: #ffffff;
  --bg-soft: #f9fafb;
  --bg-card: #ffffff;
  --border: #e5e7eb;
}
```

### タイポグラフィ
- フォント：システムフォント（Mac: SF Pro, Win: Segoe UI, 日本語: Hiragino Sans / Yu Gothic UI）
- 本文サイズ：16px
- 見出し階層：h1 36px / h2 26.4px / h3 20px

### コンポーネント
- `.card` ─ 情報カード（角丸12px、ホバー時に浮き上がる）
- `.callout` ─ 注釈ボックス（info/success/warning/error/tip）
- `.steps` ─ 番号付きステップリスト
- `.timeline` ─ Phase表示タイムライン
- `.shortcut-card` ─ ショートカットキー表示
- `.faq-item` ─ 折りたたみQ&A（detailsベース）

### レスポンシブブレークポイント
- 900px以下：モバイル（サイドバーがハンバーガーメニュー化）

---

## 8. 関連メモリ・参考ファイル

### Claude Codeのメモリ（重要なナレッジ）
- `~/.claude/projects/-Users-m-Workspace-mirai/memory/maruhashi-business-rules.md`
  - エイムハイ株式会社の命名規則、敬称ルール、技術詳細の取り扱い
- `~/.claude/projects/-Users-m-Workspace-mirai/memory/MEMORY.md`
  - 案件全体のメモリインデックス

### 関連プロジェクト・ドキュメント
- `/Users/m/Workspace/mirai/00_knowledge/clients/丸橋さん/overview.md`
  - 丸橋さん案件全体概要、Phase進捗
- `/Users/m/Workspace/mirai/00_knowledge/clients/丸橋さん/meetings/2026-05-01_田中さんMTG.md`
  - 本サイト制作のきっかけとなったMTG議事録
- `/Users/m/Workspace/mirai/00_knowledge/clients/丸橋さん/projects/Claude_Code研修マニュアル.md`
  - 元になったマニュアルMD（Cursor版・参考用に残してある）
- `/Users/m/Workspace/mirai/00_knowledge/clients/丸橋さん/projects/ビジサポ_ロードマップ.md`
  - Phase 0-9の元ネタ
- `/Users/m/Workspace/mirai/CLAUDE.md`
  - プロジェクト全体ルール

### コンテンツ元素材
- `/Users/m/Workspace/mirai/00_knowledge/clients/LocaLink/meetings/2026-03-07_研修_transcript.md`
  - LocaLink AI研修の全文文字起こし（事例の元ネタ）
- `/Users/m/Downloads/2026-03-09_ビジサポ様_セッションレポート.docx`
- `/Users/m/Downloads/2026-03-18_ビジサポ様_第3回講習_議事録.docx`
- `/Users/m/Downloads/AIエージェント講習 第4回 議事録（2026-03-26）.docx`
- `/Users/m/Downloads/ビジサポ様_AIエージェントロードマップ.docx`

---

## 9. 今後の予定・宿題

### 直近のマイルストーン
- **5/6（水）：** 丸橋さん訪問（オフライン）でこのサイトをデモ
- 健介さん向けの送付タイミングは丸橋さんと相談

### Codex側で進めてほしいこと候補

#### A. コンテンツ拡充
- [ ] 各章にスクリーンショット追加（実画面の埋め込み）
- [ ] 業界別ロードマップを別ページ化（保険/会計/不動産以外も）
- [ ] 動画コンテンツ埋め込み（YouTubeデモ動画作成→埋め込み）
- [ ] ケーススタディ詳細ページ追加

#### B. 機能追加
- [ ] 検索機能の強化（全ページ横断検索）
- [ ] 章ごとのアンケート/フィードバック収集機能
- [ ] PDFダウンロード機能（章ごと・全体）
- [ ] 進捗トラッキング（読了管理）
- [ ] コメント機能（共有用）

#### C. ブランディング
- [ ] エイムハイ株式会社のロゴ追加
- [ ] OGP画像作成・埋め込み
- [ ] favicon を SVG ベースから画像へ
- [ ] カスタムドメイン取得・設定（例：academy.aimhigh.jp）

#### D. SEO/マーケ
- [ ] meta description / og:image の整備
- [ ] sitemap.xml / robots.txt 追加
- [ ] Google Analytics 設置
- [ ] お問い合わせフォーム or LINE誘導

#### E. 国際化
- [ ] 英語版作成（フランチャイズ海外展開用）

---

## 10. 注意事項・引き継ぎ時の確認

### Codex（または他のAI）で作業する際

1. **ターミナル前提に戻さない**
   - Desktop App中心の方針を維持
   - 「Claude Code（ターミナル版）」を強調しない

2. **エイムハイ株式会社名義を維持**
   - 「デジタルツール研究所」「アドマーケティング」を出さない
   - すべての文書で「エイムハイ株式会社」

3. **特定クライアント名を出さない**
   - 「ビジサポ様」「LocaLink様」「丸橋様」等は本サイトに出さない
   - ケーススタディは業種名のみで匿名化（例：「保険代理店の場合」）

4. **コミットメッセージ規約**
   - Conventional Commits風で（refactor:/feat:/fix:/update:/docs:）
   - Co-Authored-By タグ付き
   - 例：`feat: 業界別ケーススタディページを追加`

5. **編集後は必ず動作確認**
   - GitHubにpush → Vercelで自動デプロイ → 公開URLで確認
   - 各章のリンクが切れていないか確認

### 既知の課題・改善余地

| 項目 | 状態 | 優先度 |
|------|------|-------|
| サイドバーが各HTMLに直書きで重複 | コンポーネント化したい | 中 |
| 画像が一切ない（テキストのみ） | スクショ追加で説得力UP | 高 |
| カスタムドメインなし | ブランディング強化に必要 | 中 |
| OGP画像なし | SNS共有時の見栄え | 中 |
| Analytics未設置 | アクセス測定不可 | 低 |
| 英語版なし | 海外展開時に必要 | 低 |

---

## 11. リニューアル前の旧バージョン（参考）

### 旧構成（2026-05-02 午前 / 第1コミット）
- Cursor + Claude Code（ターミナル）中心
- 「事例集スタイル」を強調
- ターゲット：開発者寄り・ガチ勢

### 現行構成（リニューアル後 / 第2コミット）
- Claude Desktop App中心
- 3モード（Chat/Work/Code）軸
- ターゲット：AIに不慣れな上場企業上層部・経営層

### Git履歴で旧版を確認したい場合

```bash
git log --oneline
# b8c3a79 Initial release: Claude Code Academy （旧版）
# 49f81da refactor: Claude Desktop App中心の構成にリニューアル （現行）

git checkout b8c3a79  # 旧版を見る
git checkout main     # 戻る
```

---

## 12. 連絡・相談先

### 制作者・伴走者
- **松岡哲平**（株式会社デジタルツール研究所 / エイムハイ株式会社共同事業）
- t.matsuoka@digitool-lab.com

### 共同事業パートナー
- **田中さん**（エイムハイ株式会社）
- **丸橋さん**（エイムハイ株式会社）

### 想定エンドユーザー
- **健介さん**（田中の弟、上場企業の上層部にClaude導入支援中）
- 経営層の Claude 契約済みだが使いこなせていない方

---

## 付録：このサイトのSelling Point（営業時の訴求ポイント）

1. **「Claudeを契約したのに使えていない」を直接解決**
   - 健介さんルートの上場企業のような「契約済み・未活用」層に刺さる

2. **30分で動かせる即効性**
   - 第2章（セットアップ）を30分で読み終えれば、即実践可

3. **9章＋付録の網羅性**
   - 経営層・現場・初心者・中級者すべてに使える

4. **ターミナル/コマンド一切不要**
   - 過去にターミナルで挫折した人にも届く

5. **エイムハイブランドの確立**
   - フランチャイズ展開時の標準教材として転用可

6. **継続的アップデート可能**
   - GitHubで管理、Vercelで即反映、AIで内容改善も容易

---

*この引き継ぎ書は2026-05-02時点の情報です。Codex側で大きな構成変更を行う場合は、本ファイルも併せて更新してください。*

*© 2026 エイムハイ株式会社 / Claude Academy*
