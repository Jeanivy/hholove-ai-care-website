# HHOLOVE AI Care — 官网 AI 化升级交互原型

HHOLOVE Warm Tech 品牌体系下的官网 AI 化重构高保真原型（纯原生 HTML / CSS / JavaScript，零构建依赖，开箱即跑），支持中英双语切换、品牌视觉 / 结构线稿双模式切换及桌面 / 移动端全响应式交互。

- **在线预览（GitHub Pages）**：https://jeanivy.github.io/hholove-ai-care-website/

## 核心页面结构（6 屏转化骨架）

1. **第 1 屏 · 品牌首屏 Hero**：暖奶白留白排版 + 硬件与宠物实景 + 实时个体洞察胶囊（支持 Mochi / Charlie 切换）。
2. **第 2 屏 · 三大日常场景的 AI 能力（如厕 / 喂食 / 喂水）**：横向滑块卡片聚焦每个场景对应的 AI 能力（`AI Recognition` / `AI Track` / `AI Guard`）与官方 App 真实趋势图，支持「查看该场景 AI 能力 / 在 App 中体验」双 CTA 及 DonutAI 保留旧用品解锁轻引导（移动端自动切换全屏 Dialog）。
3. **第 3 屏 · HHOLOVE App 交互样机与透明权益分层**：竖屏手机样机支持 3 宠物切换与「看清今天 / 14 天基线 / 洞察与日记」三层递进；下方清晰对照「免费基础 App」与可选「AI Care Standard / Premium」。
4. **第 4 屏 · Asteria™ 技术信任章节 + 3 档电商货架**：冰晶蓝独立技术章节 +「推荐起步方案 / 全部智能硬件 / 耗材与配件」三档清晰货架；首屏默认主推 DonutAI Camera（内置 1/2/3 只装实时切换与 1 月中旬美仓预购蓄水）、YUNO 现货与 Smart Care Pro Duo。
5. **第 5 屏 · 全球背书、兽医视角与暖夜隐私舱**：40+ 国家 / 150,000+ 家庭信任背书 + 端侧人像打码与物理遮镜互动演示。
6. **第 6 屏 · FAQ + Final CTA + 邮件留资 + 页脚**：5 条高频购买答疑 + 4 项安心购保障 + 邮件订阅表单与 4 列暖夜页脚。

## 目录结构

```text
.
├── index.html          # 页面语义结构与共享 SVG 图标 / 双色品牌 Logo
├── styles.css          # Warm Tech 视觉体系、响应式布局与结构线稿样式
├── app.js              # PRICING_CONFIG 真源、中英 I18N、场景/App/货架数据与全部交互逻辑
├── assets/             # 全站实际引用的实景图、硬件产品图与官方 App 趋势图
│   └── app-charts/     # 如厕 / 进食 / 饮水三场景中英双语 App 数据图
├── .nojekyll           # GitHub Pages 纯静态直出标记
└── README.md
```

## 本地启动与二次迭代

仓库为纯静态前端项目，无需安装依赖即可在任意静态服务器下预览：

```bash
git clone https://github.com/Jeanivy/hholove-ai-care-website.git
cd hholove-ai-care-website

# 方式 1：Python 内置静态服务
python3 -m http.server 8775

# 方式 2：Node npx serve
npx serve -l 8775 .
```

启动后访问 `http://127.0.0.1:8775/` 即可。

### 常用修改入口（全部集中在 `app.js`）
- **DonutAI 预购 / 现货切换唯一真源**：`DONUT_PREORDER_CONFIG`（`mode: 'preorder' | 'instock'` 及 `shipWindowZh/En`，一处修改全站联动）
- **订阅价格单一真源**：`PRICING_CONFIG`（`app.js` 顶部）
- **选购大菜单 3 张配置大卡**：`DATA.mega.{zh,en}.shop.featuredCards`
- **中英文静态文案**：`I18N.zh` / `I18N.en`
- **三大场景（如厕 / 喂食 / 喂水）**：`DATA.scenes.zh` / `DATA.scenes.en`
- **App 样机数据与货架产品**：`DATA.app` / `DATA.shelves`
- **抽屉详情页蓝图**：`getDrawerContent()`
