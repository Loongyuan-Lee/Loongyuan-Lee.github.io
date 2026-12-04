# Loongyuan Lee

曜石黑 × 香槟金单屏主页：左半边小枝樱花与四朵细线彼岸花摇曳生风、光标掠过印出渐隐猫爪盖影，右半边双尾锦鲤与鱼群循环游曳（带胶囊防重叠与水波扰动），背景居中嵌入纯矢量重制卡塞尔学院校徽（默认 80% 亮度，支持滚轮调光；拉满至最高亮度时小猫才会从校徽顶端探头出现）。

前景围绕圆形 GitHub 主页头像、可双向掀开/拉回的名字（`Loongyuan Lee` ↔ `Li Haolong`）与 `“Who was I?”` 展开完整互动机关：问号小鱼及校徽底部的金虾、金蟹均可点击四次落上台面；揭开名字掉落的扇贝会被小猫甩砸向头像，使圆头像滚落台面（保留可点击 GitHub 超链接，小猫也会敏捷跑开避让）、原地留下青铜长命锁并掉落猫罐头；小猫开心吃完鱼、虾、蟹与罐头四份食物后，会蹬墙钻回校徽带出青铜钥匙，将钥匙拖至长命锁锁孔开锁后，机关随即触发——两条并行青铜通道向上连通校徽并注入滚烫岩浆，将校徽染红并蔓延裂纹（整体完整而不碎裂）；此时长按校徽即可体验逐渐增强的类 Android 15 蓄力抖动，持续数秒后校徽轰然坠落，将长命锁、通道、名字、签名与底台、“地”和头像悉数砸落屏底，小猫则在触发坠落的瞬间两次蹬墙跃出页面上方逃离。

## 文件结构

- [index.html](index.html) — 居中主景、樱花枝条与四株彼岸花、纯矢量校徽（含底圈虾蟹）及机关小猫舞台
- [styles.css](styles.css) — 暗色融合、双向揭幕名字遮罩、落物台面与滚动圆头像样式
- [config.js](config.js) — 头像、GitHub 主页链接、名字与个性签名配置
- [app.js](app.js) — 左侧猫爪脚垫盖影与风弹簧、右侧防重叠鱼流、双向揭字及海鲜/扇贝/滚头像互动状态机
- [assets/cassell-crest.svg](assets/cassell-crest.svg) — 纯矢量校徽备份
- `.nojekyll` — 确保 GitHub Pages 直接托管静态文件

## 推送到 GitHub Pages

1. 确认远程仓已关联 **`Loongyuan-Lee.github.io`**（或检查 `git remote -v`）。
2. 在当前目录运行：

```bash
git add .
git commit -m "feat: add sakura & spider lilies, paw prints, and seafood cat story"
git push -u origin main
```
