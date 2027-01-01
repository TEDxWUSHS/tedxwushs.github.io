# React + Vite

## 公開サイトの手動デプロイ

GitHubの **Actions → CD — Deploy to GitHub Pages → Run workflow** から、
ブランチに `main` を選んで実行します。Lint・サイトデータ検査・ビルドが成功すると、
GitHub Pagesへ公開されます。`main` 以外のブランチでは公開処理をスキップします。

CIは引き続きpush・pull request時に実行され、CDは手動実行のみです。
GitHub Pagesの公開元は **Settings → Pages → Source: GitHub Actions** を使用します。
通常の公開には上記ワークフローを使用してください。

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
