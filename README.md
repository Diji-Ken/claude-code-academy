# Claude Academy

Claude Desktop AppでAIを仕事に活かす実践ガイド。Chat / Work / Code の3モードを使って業務の半分をAIに任せるための、9章＋付録で完全網羅した研修サイト。

**🌐 公開URL：** https://claude-code-academy-six.vercel.app/

## サイト構成

```
claude-code-academy/
├── index.html              # トップページ（目次・概要）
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
│   ├── styles.css          # 共通スタイル
│   ├── app.js              # 共通スクリプト
│   └── sidebar.html        # サイドバー（参考用）
├── vercel.json             # Vercelデプロイ設定
└── README.md
```

## 特徴

### Claude Desktop App中心の構成
- ターミナル/コマンドラインの知識は一切不要
- Chat / Work / Code の3モードで業務をカバー
- Projects機能で業務をテンプレ化
- Connectors（Gmail/Slack/Notion等）でボタン1つの連携

### こんな方におすすめ
- Claudeを契約したのに使いこなせていない方
- AIに不慣れで、ターミナル操作が怖い方
- 社内研修としてAI導入を進めたい方
- 業務の半分をAIに任せたい方

## ローカルで開く

```bash
cd /Users/m/Workspace/mirai/00_knowledge/clients/丸橋さん/code/claude-code-academy
open index.html
```

## ローカルサーバーで動かす（推奨）

```bash
python3 -m http.server 8000
# その後ブラウザで http://localhost:8000 にアクセス
```

## デプロイ

GitHubにpushすれば、自動でVercelに反映されます。

```bash
git add . && git commit -m "update: 内容更新" && git push
```

または手動で：

```bash
vercel --prod --scope thrends
```

## カスタマイズ

### カラーテーマ変更
`assets/styles.css` 冒頭の `:root` 内の変数：

```css
--accent: #d97706;        /* メインアクセント */
--accent-light: #fbbf24;  /* 明るめアクセント */
--primary: #0c111d;       /* テキスト主色 */
```

### 章を追加・削除
1. 新しい `chapter-X.html` を既存のテンプレートをコピーして作成
2. 各HTMLのサイドバー部分にナビ項目を追加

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
- ✅ 外部依存ゼロ（CDN不使用）

## 技術構成

- 純粋なHTML/CSS/JavaScript（フレームワーク不要）
- 外部ライブラリゼロ
- ビルドプロセス不要
- 即デプロイ可能

## ライセンス

© 2026 エイムハイ株式会社

社内研修・取引先共有用としてご利用ください。
