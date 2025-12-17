# SECS/GEM Host-side Landing (Vue 3 + Vite)

面向晶圓廠 / 工廠端（Host / MES / EAP）的 SECS/GEM 導入優勢 Landing Page：
- 工廠端核心優勢（可視 / 可控 / 可追溯）
- (A) GEM 功能 → KPI 對照表
- (B) 工廠端 GEM Minimum Set 驗收清單
- (C) SECS/GEM vs 非標準通訊 比較表
- GitHub Pages 自動部署（Actions）

## 1) 本機啟動

```bash
npm install
npm run dev
```

## 2) Build

```bash
npm run build
npm run preview
```

## 3) GitHub Pages 一鍵部署（已打包）

1. 在 GitHub 建立一個新的 Repo（例如：`secs-gem-host-landing`）
2. 把這個專案內容 push 到該 repo 的 `main` 分支
3. 到 GitHub Repo → **Settings** → **Pages**
   - Build and deployment → Source：選 **GitHub Actions**
4. push 後 Actions 會自動 build & deploy
5. 站點會出現在：
   `https://<你的帳號>.github.io/<repo_name>/`

> ✅ 已在 `vite.config.js` 支援 `BASE_URL`，Actions 會自動用 repo 名稱設定 base path，不用你手改。

## 4) 你要改文案 / 表格？

所有內容集中在：
- `src/data/content.json`
