# IBDP Chinese A · 《了不起的盖茨比》精读 Tracker

面向 IBDP 中文 A 的交互式精读工具，按九章追踪四条线索：

1. **情节发展** — 节拍、张力与结构位置  
2. **人物形象** — 性格抓手、弧线与塑造手法  
3. **文学手法** — 象征、叙事、意象、反讽等  
4. **作用分析** — 手法如何服务人物、情节与主题  

## 在 GitHub 里打开

- **PR**：https://github.com/cuijinqueen-cyber/IBDP-Chinese-A/pull/40  
- **源码目录**：https://github.com/cuijinqueen-cyber/IBDP-Chinese-A/tree/cursor/gatsby-close-reading-tracker-3d52  
- **网页预览（单文件）**：  
  https://htmlpreview.github.io/?https://github.com/cuijinqueen-cyber/IBDP-Chinese-A/blob/cursor/gatsby-close-reading-tracker-3d52/gatsby-tracker.html  

### 开启正式 GitHub Pages（一次设置）

1. 合并本 PR 到 `main`  
2. 打开 https://github.com/cuijinqueen-cyber/IBDP-Chinese-A/settings/pages  
3. **Build and deployment → Source** 选 **GitHub Actions**  
4. 完成后访问：`https://cuijinqueen-cyber.github.io/IBDP-Chinese-A/`

## 本地使用

直接打开 `index.html` / `gatsby-tracker.html`，或：

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

章节勾选与批注保存在浏览器 `localStorage`，可导出单章 Markdown 笔记。

## 结构

```
index.html      # 入口
css/styles.css  # 样式
js/data.js      # 章节与人物精读数据
js/app.js       # 视图与进度逻辑
```
