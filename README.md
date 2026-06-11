# 天機閣 · 液態玻璃登入頁

「glass liquid UI」技術展示：一個算命網站風格的登入介面，純 HTML / CSS / 原生 JS，無任何框架與依賴。

## 用到的技術

| 效果 | 實作 |
|---|---|
| 玻璃擬態 | `backdrop-filter: blur() saturate()` + 半透明漸層底 |
| 液態折射 | SVG `feTurbulence` + `feDisplacementMap`，經 `backdrop-filter: url(#liquid)` 套到玻璃卡上（Chromium 支援；其他瀏覽器自動 fallback 成純 blur） |
| 發光背景 | 三顆大色塊 + `filter: blur(90px)` 的 aurora blob，`@keyframes` 緩慢漂移 |
| 玻璃邊緣光 | 多層 `inset box-shadow`（上亮下暗）+ 細白描邊 |
| 高光追蹤 | JS 把指標座標寫進 CSS 變數，`radial-gradient` 跟著移動（specular highlight） |
| 3D 微傾斜 | `perspective() rotateX/Y`，僅在 `pointer: fine` 裝置啟用 |
| 流光按鈕 | `background-size: 220%` 漸層位移 + 斜向 sheen 掃光 |
| 星空 | JS 隨機撒 90 顆星，CSS 變數控制各自的閃爍週期 |

支援 `prefers-reduced-motion`，RWD 以手機優先。

## 本地預覽

```bash
python3 -m http.server 8000
```

## License

MIT
