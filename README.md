# Claude Code Academy

AIに仕事を任せるための実践ガイド。Claude Code・Cursor・ChatGPTを使いこなして業務の半分をAIに任せるための、9章＋付録で完全網羅した研修サイト。

## サイト構成

```
claude-code-academy/
├── index.html              # トップページ（目次・概要）
├── chapter-1.html          # 第1章 AIツールの全体像
├── chapter-2.html          # 第2章 セットアップ編
├── chapter-3.html          # 第3章 基本操作編
├── chapter-4.html          # 第4章 仕事を任せる15事例
├── chapter-5.html          # 第5章 業務システム連携
├── chapter-6.html          # 第6章 プロのコツ10選
├── chapter-7.html          # 第7章 料金プランの選び方
├── chapter-8.html          # 第8章 つまずきと解決法
├── chapter-9.html          # 第9章 活用ロードマップ
├── glossary.html           # 用語集
├── prompts.html            # プロンプト集（30+）
├── assets/
│   ├── styles.css          # 共通スタイル
│   ├── app.js              # 共通スクリプト
│   └── sidebar.html        # サイドバー（参考用）
├── vercel.json             # Vercelデプロイ設定
└── README.md
```

## ローカルで開く

ファイルをダブルクリックするだけ。または：

```bash
cd /Users/m/Workspace/mirai/00_knowledge/clients/丸橋さん/code/claude-code-academy
open index.html
```

## ローカルサーバーで動かす（推奨）

```bash
# Python 3が入っている場合
python3 -m http.server 8000

# その後ブラウザで http://localhost:8000 にアクセス
```

または：

```bash
npx serve
```

## Vercelにデプロイ

### 方法1：Vercel CLI（最速）

```bash
# Vercel CLIインストール（初回のみ）
npm i -g vercel

# デプロイ
cd /Users/m/Workspace/mirai/00_knowledge/clients/丸橋さん/code/claude-code-academy
vercel

# 本番デプロイ
vercel --prod
```

### 方法2：GitHub経由

1. このフォルダをGitHubリポジトリにpush
2. https://vercel.com/new で「Import Git Repository」
3. リポジトリを選択 → Deployクリック
4. 自動でURLが発行される

### 方法3：ドラッグ＆ドロップ

1. https://vercel.com/new
2. このフォルダをそのままドラッグ
3. Deployクリック

## Cloudflare Pagesにデプロイ

```bash
# Wrangler CLIインストール
npm i -g wrangler

# デプロイ
wrangler pages deploy .
```

## Netlifyにデプロイ

```bash
# Netlify CLIインストール
npm i -g netlify-cli

# デプロイ
netlify deploy --prod --dir=.
```

## カスタマイズ

### ロゴ変更
`assets/styles.css` の `.sidebar-logo` クラス、各HTMLの `<link rel="icon">` 内SVG。

### カラーテーマ変更
`assets/styles.css` 冒頭の `:root` 内の変数：

```css
--accent: #d97706;        /* メインアクセント */
--accent-light: #fbbf24;  /* 明るめアクセント */
--primary: #0c111d;       /* テキスト主色 */
```

### 章を追加・削除
1. 新しい `chapter-X.html` を既存のテンプレートをコピーして作成
2. 各HTMLのサイドバー部分（`<aside class="sidebar">`）にナビ項目を追加

## 機能

- ✅ レスポンシブデザイン（PC・タブレット・スマホ対応）
- ✅ ダーク/ライトモード切替
- ✅ 章間ナビゲーション
- ✅ サイドバー検索
- ✅ コードコピーボタン
- ✅ 進捗バー（読み進め）
- ✅ チェックリスト（永続化）
- ✅ 印刷対応
- ✅ シンタックスハイライト

## 技術構成

- 純粋なHTML/CSS/JavaScript（フレームワーク不要）
- 外部ライブラリゼロ（CDN依存なし）
- ビルドプロセス不要
- 即デプロイ可能

## 共有方法

### URLで共有
Vercelデプロイ後、`https://your-project.vercel.app` をシェア

### PDFで共有
ブラウザの印刷機能 → PDF保存（各章ごと、または全章まとめて）

### イントラ展開
社内サーバーにアップロード → 社内URL発行

## ライセンス

© 2026 エイムハイ株式会社

社内研修・取引先共有用としてご利用ください。
