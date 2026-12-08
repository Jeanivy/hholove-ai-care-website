/**
 * HHOLOVE AI Care 官网升级 — Warm Tech 合体原型交互脚本
 * 视觉体系：Warm Tech 暖奶白 (#FAF7F3) × 活力橙 (#FF7600) × 蒂芙尼青 (#2DCCD3)
 *          × Asteria 生态蓝 (#E8F1FE→#C9DFFC / #1E4F91) × 暖夜黑巧 (#18100C)
 */

(() => {
  'use strict';

  /* ==================== 集中定价真源配置（单一数字真源） ==================== */
  /**
   * 价格配置说明：
   * - 当前原型统一对齐 YUNO 2026.11 基准页（Standard $5.99/月、Premium $8.99/月）。
   * - 历史单台设备老专项曾存在 $4.99/月 档位；正式上线前需按美/欧/日各区域站最终商业价格真源核定。
   * - 修改此处配置即可同步更新全页权益对照、FAQ、全站蓝图与权益对比矩阵。
   */
  const PRICING_CONFIG = (() => {
    const standardMonthly = '$5.99';
    const premiumMonthly = '$8.99';
    const legacySingleMonthly = '$4.99';
    return {
      standardMonthly,
      premiumMonthly,
      legacySingleMonthly,
      noteZh: `价格配置口径：当前原型对齐 YUNO 2026.11 基准（Standard ${standardMonthly}/月、Premium ${premiumMonthly}/月；历史单台老专项曾有 ${legacySingleMonthly} 档，正式上线前以各国家站价格真源为准）。`,
      noteEn: `Pricing note: Prototype uses the YUNO 2026.11 baseline (Standard ${standardMonthly}/mo, Premium ${premiumMonthly}/mo; legacy single-device offers listed ${legacySingleMonthly}/mo—final regional pricing to be synced before launch).`,
    };
  })();

  /* ==================== DonutAI 1 月中旬美仓预购蓄水配置（单一状态真源） ==================== */
  /**
   * 1 月中旬美仓到货转现货时，仅需将 mode 切为 'instock' 并按需更新发货窗文案，
   * 全站公告条、导航徽标、3 场景轻装条、第 4 屏货架、设备对比表、预购抽屉与页脚即自动同步切换。
   */
  const DONUT_PREORDER_CONFIG = {
    mode: 'preorder', // 'preorder' | 'instock'
    shipWindowZh: '1 月中旬美国仓发货 · 发货前随时可退',
    shipWindowEn: 'Ships Mid-Jan from US Warehouse · Free Cancellation Anytime',
    inStockWindowZh: '美国本地仓现货直发 · 30 天居家无忧试',
    inStockWindowEn: 'In Stock · Ships Fast from US Warehouse · 30-Day Home Trial',
    packs: {
      zh: {
        '1': {
          key: '1',
          label: '1 只装',
          chipLabel: '1 只装',
          tag: '单场景起步',
          sceneSummary: '覆盖如厕 / 喂食 / 喂水任选 1 处',
          pitch: '无需更换现有食盆、水碗或猫砂盆，35–70cm 磁吸或立放即可开启单场景 AI Care 记录与每日日记。',
          caps: ['免换旧设备', '单场景精准记录', '35–70cm 磁吸/立放'],
          capsInstock: ['免换旧设备', '单场景精准记录', '35–70cm 磁吸/立放'],
          pricePreorder: null, // 由 getDonutUi 动态跟随 shipWindow 生成
          priceInstock: '单只装现货直发',
          perk: '早鸟 VIP 优先发货 + 首发立减资格',
          perkInstock: '现货直发 · 支持随单联购 AI Care',
        },
        '2': {
          key: '2',
          label: '2 只装',
          chipLabel: '2 只装 · 热门',
          tag: '热门双场景',
          sceneSummary: '吃 + 喝 或 吃 + 厕 双角落联动',
          pitch: '同时守住进食与饮水（或如厕）两大高频角落，多视角自动汇入同一宠物档案，性价比更高。',
          caps: ['双场景交叉洞察', '多只装早鸟立省', '无缝并入老客档案'],
          capsInstock: ['双场景交叉洞察', '双只装套装立省', '无缝并入老客档案'],
          pricePreorder: '双只装早鸟立省',
          priceInstock: '双只装套装立省',
          perk: '双只装早鸟立减 + 优先发首批现货',
          perkInstock: '双只装立减优惠 · 美仓现货速发',
        },
        '3': {
          key: '3',
          label: '3 只装',
          chipLabel: '3 只装',
          tag: '全场景覆盖',
          sceneSummary: '如厕 + 喂食 + 喂水全覆盖',
          pitch: '一次配齐三大核心生活角落，无需大换血现有用品即可拥有完整 14 天个人习惯基线与异常预警。',
          caps: ['三大场景全覆盖', '最高早鸟礼遇', '老客新客直连'],
          capsInstock: ['三大场景全覆盖', '3 只装最高立省', '老客新客直连'],
          pricePreorder: '全场景早鸟专享',
          priceInstock: '全场景 3 只装立省',
          perk: '最高档早鸟立减 + 首发 AI Care 专属礼遇',
          perkInstock: '全场景最高立省 · 支持联购 AI Care',
        },
      },
      en: {
        '1': {
          key: '1',
          label: '1-Pack',
          chipLabel: '1-Pack',
          tag: '1 Core Spot',
          sceneSummary: 'Covers 1 spot: Litter, Feeding, or Hydration',
          pitch: 'Keep your existing bowl, fountain, or litter box—mount magnetically or stand 35–70cm away to unlock AI Care trends and daily clips.',
          caps: ['No Hardware Swap', '1 Core Spot', '35–70cm Flexible Mount'],
          capsInstock: ['No Hardware Swap', '1 Core Spot', '35–70cm Flexible Mount'],
          pricePreorder: null, // 由 getDonutUi 动态跟随 shipWindow 生成
          priceInstock: '1-Pack · In Stock',
          perk: 'Priority Mid-Jan US batch + early-bird savings',
          perkInstock: 'In stock US warehouse · AI Care bundle ready',
        },
        '2': {
          key: '2',
          label: '2-Pack',
          chipLabel: '2-Pack · Popular',
          tag: 'Most Popular',
          sceneSummary: 'Pair Feeding + Hydration or Feeding + Litter',
          pitch: 'Cover two high-frequency corners at once so daily eating, drinking, or litter routines merge automatically into one unified pet profile.',
          caps: ['2-Spot Sync', 'Multi-Pack Early Savings', 'Joins Existing Gear'],
          capsInstock: ['2-Spot Sync', '2-Pack Bundle Save', 'Joins Existing Gear'],
          pricePreorder: '2-Pack Early Savings',
          priceInstock: '2-Pack Bundle Save',
          perk: 'Early-bird 2-pack savings + first-wave US dispatch',
          perkInstock: 'Save on 2-Pack · Fast US dispatch',
        },
        '3': {
          key: '3',
          label: '3-Pack',
          chipLabel: '3-Pack',
          tag: 'All 3 Spots',
          sceneSummary: 'Full Litter + Feeding + Hydration coverage',
          pitch: 'Unlock complete 14-day baselines across every daily corner without replacing the bowls or litter box your pet already loves.',
          caps: ['All 3 Scenarios', 'Best Early Value', 'Unified Pet Timeline'],
          capsInstock: ['All 3 Scenarios', 'Best 3-Pack Value', 'Unified Pet Timeline'],
          pricePreorder: 'Full-Home Early Offer',
          priceInstock: '3-Pack Best Value',
          perk: 'Best early-bird bundle savings + launch AI Care perk',
          perkInstock: 'Best 3-Pack savings · AI Care bundle ready',
        },
      },
    },
  };

  /* 统一从 DONUT_PREORDER_CONFIG 动态派生全站预购/现货两态文案，确保单点切换零脱节 */
  function getDonutUi(lang) {
    const isEn = lang === 'en';
    const isPreorder = DONUT_PREORDER_CONFIG.mode !== 'instock';
    const shipWindow = isPreorder
      ? (isEn ? DONUT_PREORDER_CONFIG.shipWindowEn : DONUT_PREORDER_CONFIG.shipWindowZh)
      : (isEn ? DONUT_PREORDER_CONFIG.inStockWindowEn : DONUT_PREORDER_CONFIG.inStockWindowZh);
    const shipParts = String(shipWindow || '').split('·').map((s) => s.trim()).filter(Boolean);
    const shortShip = shipParts.length >= 2 && /^(in stock|现货|新品现货)$/i.test(shipParts[0])
      ? `${shipParts[0]} · ${shipParts[1]}`
      : (shipParts[0] || String(shipWindow || '').trim());

    return {
      isPreorder,
      shipWindow,
      shortShip,
      promoText: isPreorder
        ? (isEn
          ? `NEW · DonutAI Camera (${shortShip}) — Unlock AI Care Without Swapping Gear · 1/2/3-Pack Pre-Order Open`
          : `NEW · DonutAI Camera（${shortShip}）— 不换旧碗旧盆开启 AI Care · 1/2/3 只装早鸟预购蓄水开启`)
        : (isEn
          ? `NEW · DonutAI Camera Now In Stock (${shortShip}) — Unlock AI Care Without Swapping Gear · Save on 2 & 3-Packs`
          : `NEW · DonutAI Camera 美仓现货首发（${shortShip}）— 不换旧碗旧盆开启 AI Care · 2/3 只装立省`),
      promoCta: isPreorder
        ? (isEn ? 'Reserve Early-Bird Access' : '锁定早鸟预购权益')
        : (isEn ? 'Shop 1/2/3-Packs' : '立即选购 1/2/3 只装'),
      megaBadge: isPreorder
        ? (isEn ? 'Pre-Order' : '1月预购')
        : (isEn ? 'NEW' : '现货新品'),
      shelfBadge: isPreorder
        ? (isEn ? `Pre-Order · ${shortShip}` : `早鸟预购 · ${shortShip}`)
        : (isEn ? 'NEW · In Stock US' : '新品现货 · 美仓直发'),
      shelfCta: isPreorder
        ? (isEn ? 'Reserve Pre-Order' : '锁定早鸟预购')
        : (isEn ? 'Shop Now' : '立即选购'),
      footerLabel: isPreorder
        ? (isEn ? `DonutAI Camera (${shortShip})` : `DonutAI Camera（${shortShip}）`)
        : (isEn ? 'DonutAI Camera (In Stock)' : 'DonutAI Camera（美仓现货）'),
      compareName: isPreorder
        ? (isEn ? `DonutAI Camera (Pre-Order · ${shortShip})` : `DonutAI Camera（预购 · ${shortShip}）`)
        : (isEn ? 'DonutAI Camera (In Stock)' : 'DonutAI Camera（美仓现货）'),
      nlTitle: isPreorder
        ? (isEn ? 'Reserve DonutAI Early-Bird Pre-Order & Owner Offers' : '锁定 DonutAI 早鸟预购与专属礼遇')
        : (isEn ? 'Get Product Drops & Owner Bundle Offers' : '订阅新品动态与老客专属礼遇'),
      nlSub: isPreorder
        ? (isEn
          ? `Join the early-bird list (${shipWindow}) for 1/2/3-pack launch savings and owner perks.`
          : `留下邮箱锁定优先通知（${shipWindow}）、1/2/3 只装早鸟立减与老客套装优惠。`)
        : (isEn
          ? `DonutAI Camera is now in stock (${shortShip}) — subscribe for 2/3-pack owner bundle savings.`
          : `DonutAI Camera 现已现货开售（${shortShip}）— 订阅即可获取多只装与老客套装专属优惠。`),
      nlBtn: isPreorder
        ? (isEn ? 'Reserve Early Access' : '锁定早鸟通知')
        : (isEn ? 'Get Owner Offer' : '领取专属礼遇'),
      drawerKicker: isPreorder
        ? (isEn ? 'US PRE-ORDER · /products/donutai' : '美仓预购蓄水 · /products/donutai')
        : (isEn ? 'NEW IN STOCK · /products/donutai' : '新品现货开售 · /products/donutai'),
      drawerSubmitBtn: isPreorder
        ? (isEn ? 'Reserve Early Access' : '锁定早鸟预购')
        : (isEn ? 'Unlock Pack Offer' : '获取套装下单链接'),
      drawerPlaceholder: isPreorder
        ? (isEn ? 'Enter your email for early-bird access' : '输入常用邮箱锁定早鸟预购权益')
        : (isEn ? 'Enter your email for instant pack offer' : '输入常用邮箱获取现货套装优惠'),
      drawerFormNote: isPreorder
        ? (isEn
          ? `Pre-order funnel (${shipWindow}): syncs selected 1/2/3-pack intent to Shopify Customer Tags / Klaviyo for US batch allocation.`
          : `蓄水期说明（${shipWindow}）：支持 0 元 VIP 早鸟锁权并回收 1/2/3 只装意向配比同步至 Shopify / Klaviyo，入港后无缝转全款预购。`)
        : (isEn
          ? `In-stock mode (${shipWindow}): ready to add directly to Shopify Cart Drawer with the 6-tier AI Care bundle switcher.`
          : `现货发售态（${shipWindow}）：可直接跳转加购并自动衔接已上线的 Shopify Cart Drawer AI Care 6 档联购换购。`),
      sceneNudge(sceneId) {
        const sceneNameZh = sceneId === 'toileting' ? '如厕' : (sceneId === 'feeding' ? '喂食' : '喂水');
        const sceneNameEn = sceneId === 'toileting' ? 'Litter' : (sceneId === 'feeding' ? 'Feeding' : 'Hydration');
        if (isPreorder) {
          return isEn
            ? `Keep existing gear? Reserve DonutAI to unlock ${sceneNameEn} AI (${shortShip})`
            : `保留现有用品？早鸟预订 DonutAI 解锁「${sceneNameZh}」AI 能力（${shortShip}）`;
        }
        return isEn
          ? `Keep existing gear? Add DonutAI to unlock ${sceneNameEn} AI (${shortShip})`
          : `保留现有用品？加一颗 DonutAI 解锁「${sceneNameZh}」AI 能力（${shortShip}）`;
      },
      wireLabel: isPreorder
        ? (isEn ? `DonutAI Camera (1/2/3-Pack Pre-Order · ${shortShip})` : `DonutAI Camera（1/2/3 只装预购 · ${shortShip}）`)
        : (isEn ? `DonutAI Camera (1/2/3-Pack In Stock · ${shortShip})` : `DonutAI Camera（1/2/3 只装现货 · ${shortShip}）`),
      faqAnswer: isPreorder
        ? (isEn
          ? `Yes. DonutAI Camera mounts magnetically or stands 35–70cm from your current bowls, fountain, or litter box in 1/2/3-pack setups—and syncs seamlessly into existing YUNO or Smart Litter Box profiles. Early-bird pre-order is open now (${shipWindow}).`
          : `完全可以。DonutAI Camera 专为保留现有用品的家庭设计，35–70cm 磁吸或立放即可守住如厕、喂食、喂水三大角落（支持 1/2/3 只装，老客已有 YUNO 或智能猫砂盆也能补一颗汇入同一档案）。当前已开放早鸟预购锁权（${shipWindow}）。`)
        : (isEn
          ? `Yes. DonutAI Camera mounts magnetically or stands 35–70cm from your current bowls, fountain, or litter box in 1/2/3-pack setups—and syncs seamlessly into existing YUNO or Smart Litter Box profiles. Now in stock (${shipWindow}).`
          : `完全可以。DonutAI Camera 专为保留现有用品的家庭设计，35–70cm 磁吸或立放即可守住如厕、喂食、喂水三大角落（支持 1/2/3 只装，老客已有 YUNO 或智能猫砂盆也能补一颗汇入同一档案）。现已现货发售（${shipWindow}）。`),
      packPrice(pack) {
        if (isPreorder) {
          return pack.pricePreorder || (isEn ? `Pre-Order · ${shortShip}` : `早鸟预购 · ${shortShip}`);
        }
        return pack.priceInstock;
      },
      packCaps(pack) {
        return isPreorder ? pack.caps : (pack.capsInstock || pack.caps);
      },
      packPerk(pack) {
        return isPreorder ? pack.perk : pack.perkInstock;
      },
    };
  }

  function escapeHtml(raw) {
    return String(raw ?? '').replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[ch]));
  }

  /* ==================== 全局交互状态 ==================== */
  const state = {
    lang: 'zh',            // 'zh' | 'en'
    mode: 'visual',        // 'visual' | 'wireframe'
    heroPet: 'mochi',      // 'mochi' | 'charlie'
    expandedSceneId: null, // 桌面端互斥展开的场景 ID（同时仅展开 1 张）
    mobileSceneIdx: null,  // 移动端全屏 Dialog 当前场景索引
    mobileSceneTrigger: null,
    appPet: 'mochi',       // 'mochi' | 'charlie' | 'multipet'
    appDepth: 'today',     // 'today' | 'trends' | 'alerts'
    diaryOpen: false,      // 手机样机底部 AI 日记片段展开态
    activeClipIdx: null,   // 当前选中的日记片段索引（原型示意回放）
    linkedFromScene: null, // 从第 2 屏场景联动跳转时的来源场景 ID
    privacyShuttered: false, // 暖夜隐私视窗：物理遮蔽镜头交互演示态
    shelf: 'starter',      // 'starter' | 'hardware' | 'supplies'
    litterModel: 'sense',  // 'sense' | 'l1' | 'pro'
    donutPack: '2',        // '1' | '2' | '3'（第 4 屏与预购抽屉双向同步）
    donutPreorderDraftEmail: '', // 预购抽屉邮箱草稿（跨切档/关开/切语言保留）
    donutPreorderOwner: false,   // 预购抽屉内“已是 HHOLOVE 老客”勾选态
    donutPreorderState: null,    // null | { type: 'ok' | 'err', email?: string, pack?: string, isOwner?: boolean }
    newsletterState: null, // null | { type: 'ok' | 'err', email?: string, pack?: string }
    activeMega: null,
    activeDrawer: null,
    lastFocusEl: null,
    lastFocusSelector: null, // 货架重渲染后的焦点兜底选择器
  };

  /* ==================== 静态中英双语文案字典 ==================== */
  const I18N = {
    zh: {
      skip_link: '跳到主要内容',
      proto_badge: 'Warm Tech 合体原型',
      proto_desc: 'HHOLOVE 双色标 · 软硬件一体实景 · 场景×App联动 · 透明付费分层',
      mode_visual: '品牌视觉',
      mode_wire: '结构线稿',
      btn_blueprint: '全站蓝图与排期 ↗',
      btn_compare_top: '设备对比表 ↗',
      promo_text: 'NEW · DonutAI Camera 1 月中旬美仓发货 — 不换旧碗旧盆开启 AI Care · 1/2/3 只装早鸟预购蓄水开启',
      promo_cta: '锁定早鸟预购权益',
      nav_shop: '选购',
      nav_care: '照护场景',
      nav_aicare: 'AI Care & App',
      nav_why: '为什么 HHOLOVE',
      nav_support: '支持',
      header_cta: '选购设备',
      wire_hero_tag: '100% 全屏通栏软硬件一体主视觉',
      wire_hero: '暖光客厅 YUNO 真机 + 爱宠居家同框（全屏铺满、零暗色蒙层）',
      wire_hero_sub: '左侧暖奶白光影留白直排深可可暖墨大字，右侧自然呈现真机与宠物互动',
      hero_eyebrow: 'ÄI CARE · O IN LOVE',
      hero_title: '持续读懂每只宠物，<br>照顾好它的每一天。',
      hero_sub: '硬件默默感知与执行，Asteria 认出每一只，HHOLOVE AI Care 在 App 里把零散日常变成看得懂的习惯与提醒。',
      hero_cta_1: '探索 AI Care',
      hero_cta_2: '选购适配设备',
      hero_micro_1: '以每只宠物为中心',
      hero_micro_2: '单设备即可开启',
      hero_micro_3: '多设备自动汇入同一宠物档案',
      whisper_label: 'AI Care · 个体洞察',
      sc_kicker: '01 · 三大日常场景的 AI 能力',
      sc_title: '在如厕、喂食与喂水里，看见 AI 读懂的每一天。',
      sc_sub: '围绕如厕、喂食、喂水三大日常，HHOLOVE AI 把零散瞬间转化为清晰的个体基线与早期预警——点击「+」查看对应 AI 能力与 App 真实趋势。',
      sc_all_cta: '了解 AI Care 完整介绍 →',
      bridge_text: 'AI 能力不局限于单一硬件：单台设备即可开启，保留旧用品也能加装 DonutAI 解锁，多设备记录自动汇入同一宠物档案。',
      bridge_cta: '查看支持设备与方案',
      app_kicker: '02 · HHOLOVE APP & AI CARE',
      app_title: '掏出手机，看清家里的每一只。',
      app_sub: '单设备即可开启，多设备自动汇总到同一宠物名下——覆盖 AI Recognition、AI Track、AI Guard、AI Moments、AI Diary 与 AI Feed 六大照护能力。',
      app_jump_back: '← 返回照护场景',
      tab_today: '看清今天',
      tab_trends: '14 天基线',
      tab_alerts: '洞察与日记',
      tier_free_tag: '随设备永久免费',
      tier_free_title: 'HHOLOVE App 基础版',
      tier_free_1: '定时定量喂食、自动铲屎清洁与远程手动控制',
      tier_free_2: '高清实时看宠、双向语音安抚与基础操作记录',
      tier_free_3: '不订阅 AI Care 也可正常完整使用硬件所有物理功能',
      tier_paid_tag: `可选进阶 · Standard ${PRICING_CONFIG.standardMonthly}/月起 · Premium ${PRICING_CONFIG.premiumMonthly}/月起`,
      tier_paid_title: 'HHOLOVE AI Care 持续照护服务',
      tier_paid_1: 'Asteria 多宠个体识别归档，跨设备汇总为专属宠物时间线',
      tier_paid_2: '14/30 天吃喝、饮水、如厕与活跃习惯基线及异常偏离提醒',
      tier_paid_3: 'Standard 含 7 天云端回看与摘要，Premium 解锁 30 天云端回看与完整 AI 日记；联购到期不自动扣费',
      mb_cta: '查看完整权益对比',
      mb_cta_app: '了解 HHOLOVE App →',
      ast_kicker: 'POWERED BY ASTERIA™ AI',
      ast_title: '同住一个家，每只宠物都有<br>自己的清晰轨迹。',
      ast_sub: '不靠项圈也不靠猜——自研多模态视觉与传感融合引擎在真实居家光线下认清每只宠物，把多设备零散记录自动归入各自档案。',
      ast_stat_1: '爱宠行为瞬间样本',
      ast_stat_2: '真实居家场景训练',
      ast_stat_3_v: '6 大能力',
      ast_stat_3: '官方 AI 核心体系',
      ast_c1_t: '无感硬件采集',
      ast_c1_d: 'YUNO、智能猫砂盆自动感知吃喝与如厕称重，或用 DonutAI Camera 贴装旧碗旧盆旁，全程无需佩戴项圈。',
      ast_c2_t: 'Asteria 多宠 Re-ID',
      ast_c2_d: '通过体态毛色与体重特征准确区分同屋多宠，支持时间轴顺手纠偏，多只同框也各自归档互不混淆。',
      ast_c3_t: '14 天个人习惯基线',
      ast_c3_d: '持续汇总 AI Recognition / Track / Feed / Moments / Diary，只和它自己平时的规律比，不拿半天数据误报。',
      ast_c4_t: '细微异常早发现',
      ast_c4_d: '饮水骤降、挑食或如厕变久时，AI Guard 主动提醒并附上对应原片，不用再翻看几小时监控回放。',
      ast_tech_3: '端云协同低延迟推理',
      ast_cta: '深入了解 Asteria 技术架构',
      hw_kicker: '03 · 选购智能硬件与套装',
      hw_title: '挑选适合你家的起步方案。',
      shelf_starter: '推荐起步方案',
      shelf_hardware: '全部智能硬件',
      shelf_supplies: '耗材与配件',
      hw_compare_hint: '拿不准选哪台？按宠物数量与场景一眼对比全部硬件。',
      hw_compare: '横向对比全系硬件参数 →',
      proof_1: '全球服务国家与地区',
      proof_2: '信赖 HHOLOVE 的宠物家庭',
      proof_3: '累计捕捉爱宠生活瞬间',
      proof_4: '德国红点等国际设计大奖',
      cert_label: '国际隐私与信息安全合规认证',
      vet_kicker: '04 · 临床兽医视角 · Kohoku Nippa Animal Hospital',
      vet_quote: '“宠物天生会隐藏不适。在诊室里，最珍贵的线索从来不是生病当天的回忆，而是主人手机里那份连续几周的进食、如厕时长和体重曲线。”',
      v_r1: '临床兽医师',
      v_n2: '浅川 雅清',
      v_r2: '动物医院院长',
      v_r3: '日常预防顾问',
      pr_kicker: 'Privacy by Design · Powered by Asteria™',
      pr_title: '只把温柔留给宠物，<br>绝不打扰家人的生活。',
      pr_cta: '了解隐私承诺与 Asteria 架构',
      pv_wire_note: '端侧隐私视觉示意：左侧人像像素马赛克打码 · 右侧仅宠物套橙色/青色四角识别框',
      pv_capsule: 'Asteria™ 端侧实时隐私保护 · 只识宠，不识人',
      pv_human_tag: '家人经过 · 端侧像素打码',
      pv_shutter_title: 'Lens Covered · 物理遮蔽已闭合',
      pv_shutter_sub: '镜头已向下旋转收入机身，客厅画面与麦克风完全停止采集',
      pv_shutter_btn: '预览一键物理遮镜',
      pv_shutter_btn_open: '恢复实时看护示意',
      p1_t: '只识宠，不识人',
      p1_d: 'Asteria 仅围绕宠物行为与个体建模，不对家人建立任何身份画像。',
      p2_t: '人像实时打码',
      p2_d: '家人走过镜头视野时，端侧自动像素马赛克模糊遮罩人体区域。',
      p3_t: '物理遮蔽镜头',
      p3_d: '镜头可一键向下旋转收入机身，肉眼可见完全物理闭合。',
      p4_t: '在家定时休眠',
      p4_d: '上班离家自动开启看护，下班回家按计划自动进入隐私休眠。',
      faq_kicker: '05 · 常见问题',
      faq_title: '购买前最关心的五个问题。',
      faq_sub: '把免费基础功能、不换旧设备预购、饮水识别口径、多宠区分和隐私控制一次说透明。',
      fcta_kicker: 'HHOLOVE AI CARE',
      fcta_title: '从今天起，读懂它没说出口的每一天。',
      fcta_sub: '单台设备即可免费起步，随时按需升级 AI Care，让家里的每只宠物都拥有自己的长期照护档案。',
      fcta_btn_1: '挑选第一台设备',
      fcta_btn_2: '对比 AI Care 权益',
      tg_1_t: '基础 App 永久免费',
      tg_1_d: '不订阅也能完整用硬件',
      tg_2_t: '联购到期不自动扣费',
      tg_2_d: '固定期限透明可选',
      tg_3_t: '30 天居家无忧试',
      tg_3_d: '真实居家环境放心体验',
      tg_4_t: '1 年官方质保',
      tg_4_d: '全球多站点售后支持',
      nl_title: '锁定 DonutAI 1 月美仓早鸟预购与专属礼遇',
      nl_sub: '留下邮箱锁定 1 月中旬美仓优先发货提醒、1/2/3 只装早鸟立减与老客套装优惠。',
      nl_label: '电子邮箱',
      nl_btn: '锁定早鸟通知',
      ft_tagline: '以每只宠物为中心，用端侧硬件、Asteria 识别与 AI Care，陪伴宠物家庭读懂每一天。',
      ft_note: `原型说明：本页已按 HHOLOVE Warm Tech 品牌规范改版。${PRICING_CONFIG.noteZh}`,
      ft_c1: '照护场景与 AI Care',
      ft_c1_1: '如厕',
      ft_c1_2: '喂食',
      ft_c1_3: '喂水',
      ft_c1_5: 'AI Care 方案与免费边界',
      ft_c2: '选购与耗材复购',
      ft_c2_2: '智能猫砂盆系列',
      ft_c2_donut: 'DonutAI Camera（1 月美仓预购）',
      ft_c2_4: '全屋照护与多宠套装',
      ft_c2_5: '混合豆腐猫砂、滤芯与耗材',
      ft_c3: '关于与支持',
      ft_c3_1: 'Asteria 原理与家庭隐私',
      ft_c3_2: '下载 HHOLOVE App',
      ft_c3_3: '联购与购物车切换方案',
      ft_c3_4: '服务体系与多站路线图',
      ft_b1: '隐私政策与数据控制',
      ft_b2: 'AI Care 服务条款',
      ft_b3: '中/美/日多站适配说明',
    },
    en: {
      skip_link: 'Skip to main content',
      proto_badge: 'Warm Tech Prototype',
      proto_desc: 'Dual-Tone Logo · Real Hardware Scenes · Scene×App Sync · Clear Tier Boundary',
      mode_visual: 'Brand Visual',
      mode_wire: 'Wireframe',
      btn_blueprint: 'Site Blueprint & Phases ↗',
      btn_compare_top: 'Compare Devices ↗',
      promo_text: 'NEW · DonutAI Camera Ships Mid-Jan (US) — Unlock AI Care Without Swapping Gear · 1/2/3-Pack Pre-Order Open',
      promo_cta: 'Reserve Early-Bird Access',
      nav_shop: 'Shop',
      nav_care: 'Pet Care',
      nav_aicare: 'AI Care & App',
      nav_why: 'Why HHOLOVE',
      nav_support: 'Support',
      header_cta: 'Shop Devices',
      wire_hero_tag: '100% Full-Bleed Hardware + Pet Hero',
      wire_hero: 'Sunlit living room with real YUNO feeder & pets at home (zero dark overlay)',
      wire_hero_sub: 'Clean warm-ivory negative space on the left for deep cocoa typography; real hardware & pets on the right',
      hero_eyebrow: 'ÄI CARE · O IN LOVE',
      hero_title: 'Understand every pet,<br>care for every day.',
      hero_sub: 'Smart devices sense and act quietly, Asteria recognizes each individual pet, and HHOLOVE AI Care turns daily moments into clear routines and early alerts.',
      hero_cta_1: 'Explore AI Care',
      hero_cta_2: 'Shop Devices',
      hero_micro_1: 'Built for every pet',
      hero_micro_2: 'Start with a single device',
      hero_micro_3: 'Multi-device sync into one pet profile',
      whisper_label: 'AI Care · Live Insight',
      sc_kicker: '01 · AI CAPABILITIES ACROSS 3 DAILY SCENARIOS',
      sc_title: 'See what AI understands across litter, feeding, and hydration.',
      sc_sub: 'Built around three essential daily moments, HHOLOVE AI turns routine visits, meals, and drinks into individual baselines and early alerts—tap “+” to explore each AI capability and real App trend.',
      sc_all_cta: 'Explore Full AI Care Guide →',
      bridge_text: 'AI capabilities are never locked to a single machine—start with one device or keep your current gear with DonutAI, and every log merges into one pet profile.',
      bridge_cta: 'Explore Compatible Devices',
      app_kicker: '02 · HHOLOVE APP & AI CARE',
      app_title: 'Open your phone. Know every pet at a glance.',
      app_sub: 'Start with one device or combine several—bringing AI Recognition, AI Track, AI Guard, AI Moments, AI Diary, and AI Feed into one pet profile.',
      app_jump_back: '← Back to Scenarios',
      tab_today: 'Today',
      tab_trends: '14-Day Baseline',
      tab_alerts: 'Alerts & Diary',
      tier_free_tag: 'Free Forever with Hardware',
      tier_free_title: 'HHOLOVE App Core',
      tier_free_1: 'Scheduled feeding, auto litter cleaning & remote manual control',
      tier_free_2: 'HD live view, two-way audio & essential activity logs',
      tier_free_3: 'Every hardware feature works fully with zero required subscription',
      tier_paid_tag: `Optional Upgrade · Standard from ${PRICING_CONFIG.standardMonthly}/mo · Premium from ${PRICING_CONFIG.premiumMonthly}/mo`,
      tier_paid_title: 'HHOLOVE AI Care Service',
      tier_paid_1: 'Asteria multi-pet ID profiles merging events across connected devices',
      tier_paid_2: '14/30-day eating, drinking, litter & activity baselines with drift alerts',
      tier_paid_3: 'Standard includes 7-day clips & summaries; Premium unlocks 30-day cloud clips & full AI Diaries (no auto-renewal on bundles)',
      mb_cta: 'Compare All Plans',
      mb_cta_app: 'Explore HHOLOVE App →',
      ast_kicker: 'POWERED BY ASTERIA™ AI',
      ast_title: 'One home, one clear profile<br>for every pet.',
      ast_sub: 'No collars and no guesswork—our multi-modal vision and sensor engine recognizes each individual pet in real home lighting, merging cross-device logs automatically.',
      ast_stat_1: 'Pet Moments Trained',
      ast_stat_2: 'Home Training Hours',
      ast_stat_3_v: '6 Core AI',
      ast_stat_3: 'Official Care Capabilities',
      ast_c1_t: 'Collar-Free Sensing',
      ast_c1_d: 'YUNO and smart litter boxes log meals, drinks, and weight automatically—or mount DonutAI Camera beside your existing bowls and litter boxes with zero hardware swap.',
      ast_c2_t: 'Asteria Multi-Pet Re-ID',
      ast_c2_d: 'Distinguishes coat patterns, posture, and weight signatures even when pets share the same frame, with one-tap timeline corrections.',
      ast_c3_t: '14-Day Personal Baseline',
      ast_c3_d: 'Unifies AI Recognition, Track, Feed, Moments, and Diary to compare every pet against their own normal—never firing false partial-day alerts.',
      ast_c4_t: 'Early Drift Detection',
      ast_c4_d: 'When hydration drops, appetite dips, or litter visits lengthen, AI Guard sends video-backed alerts so you never scrub hours of footage.',
      ast_tech_3: 'Edge + Cloud Low-Latency AI',
      ast_cta: 'Explore Asteria Architecture',
      hw_kicker: '03 · SHOP HARDWARE & BUNDLES',
      hw_title: 'Pick the right starting setup for your home.',
      shelf_starter: 'Recommended Setups',
      shelf_hardware: 'All Smart Devices',
      shelf_supplies: 'Refills & Accessories',
      hw_compare_hint: 'Not sure which setup fits best? Compare every device by home setup and daily care.',
      hw_compare: 'Compare All Devices Side-by-Side →',
      proof_1: 'Countries & Regions',
      proof_2: 'Pet Families Served',
      proof_3: 'Pet Moments Captured',
      proof_4: 'International Design Award',
      cert_label: 'Verified Security & Privacy Standards',
      vet_kicker: '04 · VETERINARY PERSPECTIVE · Kohoku Nippa Animal Hospital',
      vet_quote: '“Pets instinctively hide discomfort. In the clinic, the most valuable clue is never a single day’s memory—it is weeks of continuous eating, litter duration, and weight curves.”',
      v_r1: 'Clinical Veterinarian',
      v_n2: 'Dr. Masakiyo Asakawa',
      v_r2: 'Hospital Director',
      v_r3: 'Preventive Care Advisor',
      pr_kicker: 'Privacy by Design · Powered by Asteria™',
      pr_title: 'Focused on your pets,<br>respectful of your family.',
      pr_cta: 'Explore Privacy & Asteria Architecture',
      pv_wire_note: 'On-device privacy visual: human mosaic blur on left, orange & cyan corner frames on pets only',
      pv_capsule: 'Asteria™ On-Device Privacy · Pet-Only Vision',
      pv_human_tag: 'Family Masked · On-Device Blur',
      pv_shutter_title: 'Lens Covered · Physical Shield Active',
      pv_shutter_sub: 'Camera rotated physically inside the body—video and microphone fully paused',
      pv_shutter_btn: 'Preview Physical Shield',
      pv_shutter_btn_open: 'Resume Live Preview',
      p1_t: 'Pet-Only Vision',
      p1_d: 'Asteria models pet identities and habits—never building profiles of people.',
      p2_t: 'Real-Time Human Blur',
      p2_d: 'When family members pass by, on-device mosaic blurs human silhouettes.',
      p3_t: 'Physical Lens Shield',
      p3_d: 'Rotate the camera lens physically inside the shell with one tap for visible assurance.',
      p4_t: 'Scheduled Home Sleep',
      p4_d: 'Care automatically when you leave for work, and sleep the moment you return home.',
      faq_kicker: '05 · FAQ',
      faq_title: 'Five questions pet parents ask first.',
      faq_sub: 'Transparent answers on free core features, DonutAI no-swap pre-order, vision-based drinking detection, multi-pet ID, and privacy.',
      fcta_kicker: 'HHOLOVE AI CARE',
      fcta_title: 'Start understanding the quiet moments they never put into words.',
      fcta_sub: 'Begin free with any single device and add AI Care anytime so every pet at home builds their own long-term care profile.',
      fcta_btn_1: 'Choose Your First Device',
      fcta_btn_2: 'Compare AI Care Plans',
      tg_1_t: 'Free Core App Forever',
      tg_1_d: 'Full hardware use without paying',
      tg_2_t: 'No Auto-Renewal on Bundles',
      tg_2_d: 'Fixed-term plans, zero surprises',
      tg_3_t: '30-Day Home Trial',
      tg_3_d: 'Test comfortably in your own home',
      tg_4_t: '1-Year Official Warranty',
      tg_4_d: 'Dedicated global support team',
      nl_title: 'Reserve DonutAI Mid-Jan US Pre-Order & Owner Offers',
      nl_sub: 'Join the early-bird list for Mid-Jan US warehouse dispatch, 1/2/3-pack launch savings, and owner bundle perks.',
      nl_label: 'Email address',
      nl_btn: 'Reserve Early Access',
      ft_tagline: 'Pet-centered AI care uniting smart hardware, Asteria recognition, and HHOLOVE AI Care for every day.',
      ft_note: `Prototype note: Aligned with HHOLOVE Warm Tech brand guidelines. ${PRICING_CONFIG.noteEn}`,
      ft_c1: 'Pet Care & AI Care',
      ft_c1_1: 'Litter',
      ft_c1_2: 'Feeding',
      ft_c1_3: 'Hydration',
      ft_c1_5: 'AI Care Plans & Free Core',
      ft_c2: 'Shop & Refills',
      ft_c2_2: 'Smart Litter Box Lineup',
      ft_c2_donut: 'DonutAI Camera (Mid-Jan Pre-Order)',
      ft_c2_4: 'Complete & Multi-Pet Bundles',
      ft_c2_5: 'Tofu Litter, Filters & Liners',
      ft_c3: 'About & Support',
      ft_c3_1: 'Asteria & Family Privacy',
      ft_c3_2: 'Download HHOLOVE App',
      ft_c3_3: 'Bundle & Cart Plan Switching',
      ft_c3_4: 'Platform Architecture & Roadmap',
      ft_b1: 'Privacy & Data Controls',
      ft_b2: 'AI Care Terms',
      ft_b3: 'US / EU / JP Localization Notes',
    },
  };

  /* ==================== 动态双语内容数据 ==================== */
  const DATA = {
    heroWhisper: {
      zh: {
        mochi: {
          title: '🐾 Mochi · AI Guard 发现饮水偏低',
          desc: '昨日完整进食 4 次稳定，但连续 3 天视觉识别饮水偏低（均值 2.0 次/天 vs 14 天基线 3.5 次，降 43%），建议留意水源。',
          chips: [
            { text: 'YUNO + Litter Box Pro', tone: 'neutral' },
            { text: '体重 4.35 kg 稳定', tone: 'ok' },
            { text: '近 3 天饮水 -43%', tone: 'danger' },
          ],
        },
        charlie: {
          title: '🐾 Charlie · 今日节律平稳',
          desc: '单台 YUNO 已完整记录早晚两餐与 5 次视觉饮水；上午独处安静安稳，AI Diary 已自动生成今日 4 段精选片段（01:19）。',
          chips: [
            { text: 'YUNO 单机开启', tone: 'neutral' },
            { text: '早晚 2 餐准时完成', tone: 'ok' },
            { text: 'AI Diary 已就绪', tone: 'ok' },
          ],
        },
      },
      en: {
        mochi: {
          title: '🐾 Mochi · AI Guard Drinking Drift',
          desc: 'Yesterday’s 4 meals stayed steady, while vision-logged drinking averaged 2.0/day over 3 full days vs. 3.5 baseline (-43%).',
          chips: [
            { text: 'YUNO + Litter Box Pro', tone: 'neutral' },
            { text: 'Weight 4.35 kg steady', tone: 'ok' },
            { text: '3-day drinking -43%', tone: 'danger' },
          ],
        },
        charlie: {
          title: '🐾 Charlie · Routine On Track',
          desc: 'A single YUNO logged both meals and 5 vision-detected drinks; calm daytime rest is saved into 4 AI Diary highlight clips (01:19).',
          chips: [
            { text: 'Single YUNO Ready', tone: 'neutral' },
            { text: '2/2 meals on time', tone: 'ok' },
            { text: 'AI Diary Ready', tone: 'ok' },
          ],
        },
      },
    },

    /* 3 大核心生活场景对应的 AI 能力（如厕、喂食、喂水）：聚焦 AI 能力与 App 真实趋势 + 联动第 3 屏 App 样机 */
    scenes: {
      zh: [
        {
          id: 'toileting',
          icon: 'i-scale',
          drawer: 'scene-toileting',
          name: '如厕',
          scope: 'AI Track · 频次与体重基线',
          img: './assets/scene-litter.jpg',
          wireLabel: '如厕场景 AI 监测与体重基线实景（472px → 1140px）',
          claim: '把每一次如厕和体重，连成看得懂的健康曲线。',
          subHint: '点击「+」查看该场景 AI 能力与趋势图',
          desc: 'AI 持续追踪每次如厕频次、停留时长与个体体重波动，建立专属 14 天个人基线；一旦出现停留变久、频次骤变或体重悄然下滑，第一时间结合趋势曲线发出早期预警。',
          capabilities: ['AI Track · 频次与时长', 'AI Recognition · 个体区分', 'AI Guard · 异常停留预警'],
          ctaPrimary: '查看该场景 AI 能力',
          ctaApp: '在 App 中体验',
          donutPack: '1',
          ctaAppLink: '在 App 中试看 →',
          appTarget: { pet: 'mochi', depth: 'today', openDiary: false },
          jumpNotice: '已为你定位到 Mochi 的「如厕」跨设备 AI 监测时间线',
          frostCard: {
            chartImg: './assets/app-charts/scene-02-litter-zh.png',
            chartAlt: 'HHOLOVE App 如厕趋势真实数据图（含橙色参考基线）',
            topChip: '4.35 kg · 体重平稳',
            topNote: 'AI Track · 14 天基线',
            wireTitle: 'HHOLOVE App 数据图 · 如厕趋势',
            wireDesc: '官方 Figma 原稿：01/04–02/03 如厕折线趋势 + 体重平稳胶囊',
            footerLabel: '源自 HHOLOVE App 真实界面',
          },
        },
        {
          id: 'feeding',
          icon: 'i-bowl',
          drawer: 'scene-feeding',
          name: '喂食',
          scope: 'AI Recognition · 进食个体识别',
          img: './assets/scene-eating.jpg',
          wireLabel: '喂食场景 AI 个体识别与节律分析实景（472px → 1140px）',
          claim: '谁吃了、吃得够不够，比碗空了更重要。',
          subHint: '点击「+」查看该场景 AI 能力与趋势图',
          desc: '无需佩戴项圈，Asteria 视觉识别即可精准区分同屋每只宠物的进食次数、吃粮节律与闻粮未食行为，自动沉淀用餐高光与 14 天食欲基线，挑食或食欲走低早一步被看见。',
          capabilities: ['AI Recognition · 多宠识别', 'AI Track · 进食节律基线', 'AI Guard · 食欲下滑预警'],
          ctaPrimary: '查看该场景 AI 能力',
          ctaApp: '在 App 中体验',
          donutPack: '2',
          ctaAppLink: '在 App 中试看 →',
          appTarget: { pet: 'charlie', depth: 'today', openDiary: false },
          jumpNotice: '已为你定位到 Charlie 的「喂食」AI 个体识别记录',
          frostCard: {
            chartImg: './assets/app-charts/scene-01-eating-zh.png',
            chartAlt: 'HHOLOVE App 进食趋势真实数据图（含橙色参考基线）',
            wireTitle: 'HHOLOVE App 数据图 · 进食趋势',
            wireDesc: '官方 Figma 原稿：01/04–02/03 进食折线趋势与橙色参考基线',
            footerLabel: '源自 HHOLOVE App 真实界面',
          },
        },
        {
          id: 'drinking',
          icon: 'i-droplet',
          drawer: 'scene-drinking',
          name: '喂水',
          scope: 'AI Guard · 视觉饮水预警',
          img: './assets/scene-drinking.jpg',
          wireLabel: '喂水场景 AI 视觉饮水追踪与少饮预警实景（472px → 1140px）',
          claim: '看不见的饮水变少，AI 替你提前留意。',
          subHint: '点击「+」查看该场景 AI 能力与趋势图',
          desc: '通过视觉行为识别自动记录每只宠物的每日饮水频次与停留规律，并与 14 天个人基线持续比对；连续多日饮水偏低时主动推送视频凭证与偏离提醒，不放过隐匿少饮信号。',
          capabilities: ['AI Recognition · 视觉饮水识别', 'AI Track · 14 天饮水基线', 'AI Guard · 连续少饮预警'],
          ctaPrimary: '查看该场景 AI 能力',
          ctaApp: '在 App 中体验',
          donutPack: '2',
          ctaAppLink: '在 App 中试看 →',
          appTarget: { pet: 'mochi', depth: 'trends', openDiary: false },
          jumpNotice: '已为你定位到 Mochi 的「喂水」14 天饮水基线与偏离预警',
          frostCard: {
            chartImg: './assets/app-charts/scene-drinking-zh.png',
            chartAlt: 'HHOLOVE App 饮水趋势真实数据图（含橙色参考基线）',
            wireTitle: 'HHOLOVE App 数据图 · 饮水趋势',
            wireDesc: '官方 Figma 原稿：01/04–02/03 饮水折线趋势与橙色参考基线',
            footerLabel: '源自 HHOLOVE App 真实界面',
          },
        },
      ],
      en: [
        {
          id: 'toileting',
          icon: 'i-scale',
          drawer: 'scene-toileting',
          name: 'Litter',
          scope: 'AI Track · Litter & Weight',
          img: './assets/scene-litter.jpg',
          wireLabel: 'Litter Scenario AI Tracking & Weight Baseline Scene (472px → 1140px)',
          claim: 'Turn daily litter visits and weight into clear health trends.',
          subHint: 'Tap “+” to see AI capabilities & App trend',
          desc: 'AI continuously tracks visit frequency, duration, and individual weight curves against a personal 14-day baseline—flagging longer stays, frequency shifts, or subtle weight drops early.',
          capabilities: ['AI Track · Visits & Duration', 'AI Recognition · Individual ID', 'AI Guard · Stay Drift Alerts'],
          ctaPrimary: 'Explore Litter AI',
          ctaApp: 'Try in App',
          donutPack: '1',
          ctaAppLink: 'Preview in App →',
          appTarget: { pet: 'mochi', depth: 'today', openDiary: false },
          jumpNotice: 'Jumped to Mochi’s cross-device Litter AI timeline inside the App',
          frostCard: {
            chartImg: './assets/app-charts/scene-02-litter-en.png',
            chartAlt: 'HHOLOVE App Toilet Usage Trends real chart with orange reference line',
            topChip: '4.35 kg · Weight Steady',
            topNote: 'AI Track · 14-Day Baseline',
            wireTitle: 'HHOLOVE App Chart · Toilet Usage Trends',
            wireDesc: 'Official Figma UI: 01/04–02/03 litter trend + steady weight badge',
            footerLabel: 'HHOLOVE App · Real UI Preview',
          },
        },
        {
          id: 'feeding',
          icon: 'i-bowl',
          drawer: 'scene-feeding',
          name: 'Feeding',
          scope: 'AI Recognition · Meal Tracking',
          img: './assets/scene-eating.jpg',
          wireLabel: 'Feeding Scenario AI Multi-Pet ID & Rhythm Scene (472px → 1140px)',
          claim: 'Knowing who ate and how well matters more than an empty bowl.',
          subHint: 'Tap “+” to see AI capabilities & App trend',
          desc: 'Without collars, Asteria vision separates every pet at the bowl—logging meal count, eating rhythm, and sniff-and-leave skips so appetite dips surface days before you would notice.',
          capabilities: ['AI Recognition · Multi-Pet ID', 'AI Track · Meal Baselines', 'AI Guard · Appetite Dip Alerts'],
          ctaPrimary: 'Explore Feeding AI',
          ctaApp: 'Try in App',
          donutPack: '2',
          ctaAppLink: 'Preview in App →',
          appTarget: { pet: 'charlie', depth: 'today', openDiary: false },
          jumpNotice: 'Jumped to Charlie’s Feeding AI recognition log inside the App',
          frostCard: {
            chartImg: './assets/app-charts/scene-01-eating-en.png',
            chartAlt: 'HHOLOVE App Eating Trends real chart with orange reference baseline',
            wireTitle: 'HHOLOVE App Chart · Eating Trends',
            wireDesc: 'Official Figma UI: Jan 4–Feb 3 line trend with orange baseline',
            footerLabel: 'HHOLOVE App · Real UI Preview',
          },
        },
        {
          id: 'drinking',
          icon: 'i-droplet',
          drawer: 'scene-drinking',
          name: 'Hydration',
          scope: 'AI Guard · Vision Drinking Alerts',
          img: './assets/scene-drinking.jpg',
          wireLabel: 'Hydration Scenario AI Vision Drinking Detection Scene (472px → 1140px)',
          claim: 'Catch quiet hydration drops before they become a worry.',
          subHint: 'Tap “+” to see AI capabilities & App trend',
          desc: 'Vision-based behavior recognition automatically logs each pet’s daily drinking frequency against their 14-day personal baseline—sending video-backed AI Guard alerts when drinks drop for multiple days.',
          capabilities: ['AI Recognition · Vision Drinks', 'AI Track · 14-Day Hydration', 'AI Guard · Multi-Day Drop Alerts'],
          ctaPrimary: 'Explore Hydration AI',
          ctaApp: 'Try in App',
          donutPack: '2',
          ctaAppLink: 'Preview in App →',
          appTarget: { pet: 'mochi', depth: 'trends', openDiary: false },
          jumpNotice: 'Jumped to Mochi’s 14-day Hydration AI baseline & alert inside the App',
          frostCard: {
            chartImg: './assets/app-charts/scene-drinking-en.png',
            chartAlt: 'HHOLOVE App Drinking Trends real chart with orange reference baseline',
            wireTitle: 'HHOLOVE App Chart · Drinking Trends',
            wireDesc: 'Official Figma UI: 01/04–02/03 drinking line trend with orange baseline',
            footerLabel: 'HHOLOVE App · Real UI Preview',
          },
        },
      ],
    },

    /* 竖屏 iPhone App 演示数据（#F5F9F4 + 多猫 CV 三色 #FF7600 / #2DCCD3 / #5B6BFF + 严谨语义色） */
    app: {
      zh: {
        pets: [
          {
            id: 'mochi', slot: 1, emoji: '🐾', name: 'Mochi', role: '双机汇总',
            syncChip: 'YUNO + Pro 双机同步',
            summaryTitle: 'Mochi · 跨设备宠物档案',
            badge: '饮水 -43% 预警', badgeTone: 'danger',
            metrics: [
              { label: '截至18时进食', val: '4 次', tone: 'normal' },
              { label: '视觉饮水', val: '2 次', tone: 'danger' },
              { label: '最新体重', val: '4.35kg', tone: 'normal' },
            ],
            events: [
              { time: '08:15', dot: 'ok', title: '进食 18g · 时长 3分10秒', method: 'AI Recognition · 个体识别', src: 'AI Feed', isAi: false },
              { time: '09:42', dot: 'ok', title: '如厕 1 次 · 1分45秒 · 4.35 kg', method: '称重与红外传感归档', src: 'AI Track', isAi: true },
              { time: '13:20', dot: 'danger', title: '视觉识别饮水偏少 · 近 3 日均值 2.0 次', method: 'AI Guard · 低于 3.5 次基线', src: 'AI Guard', isAi: false },
              { time: '17:50', dot: 'ok', title: '进食 20g · 自动排除同屋 Nori', method: 'Asteria 多宠区分', src: 'YUNO', isAi: true },
            ],
            chartTitle: 'Mochi 近 7 个完整日饮水频次',
            chartBadge: '-43% 偏离基线',
            chartTone: 'danger',
            caliber: '严谨口径：完整自然日对比 14 天个人基线（3.5 次/天，满刻度 5.0）',
            baselinePct: 70, baselineTxt: '14天基线 3.5',
            points: [
              { day: '周一', val: 3.6, pct: 72, warn: false },
              { day: '周二', val: 3.4, pct: 68, warn: false },
              { day: '周三', val: 3.8, pct: 76, warn: false },
              { day: '周四', val: 3.3, pct: 66, warn: false },
              { day: '周五', val: 2.2, pct: 44, warn: true },
              { day: '周六', val: 2.0, pct: 40, warn: true },
              { day: '昨日', val: 1.8, pct: 36, warn: true },
            ],
            trendNote: 'Mochi 近 3 个完整日（2.2 / 2.0 / 1.8）视觉饮水均值降至 2.0 次/天（较 3.5 次基线降 43%）；同期进食与如厕时长平稳。',
            alertTag: 'AI Guard · 异常偏离提醒',
            alertTone: 'danger',
            alertTitle: '连续 3 天饮水均值较 Mochi 个人基线下降 43%',
            alertDesc: '联合 YUNO 视觉识别与 Litter Box Pro 如厕记录分析：近 3 天均值 2.0 次/天（基线 3.5），如厕仍保持 3 次/天无异常停留。',
            alertAdvice: '照护建议：检查饮水机滤芯与水温，晚餐可适当添少量湿粮，并留意未来 48 小时趋势。',
            diaryTitle: 'Mochi 今日 AI 日记 · 4 段高光已生成',
            diaryDesc: '“清晨准点守候在 YUNO 前干饭，午后在窗台晒了 40 分钟太阳，晚饭吃得格外香。”',
            diaryClips: [
              { time: '08:15', label: '准点守候 YUNO 出粮与进食', dur: '0:18' },
              { time: '13:20', label: '午后视觉识别饮水片段（可供核查）', dur: '0:25' },
              { time: '15:10', label: '窗台午后晒太阳打盹高光', dur: '0:19' },
              { time: '17:50', label: '晚餐与同屋 Nori 礼貌错峰进食', dur: '0:22' },
            ],
            leftBubbles: [
              { src: 'AI Recognition', ai: 'YUNO 视觉', title: '08:15 识别 Mochi 进食', desc: 'Asteria 从同屋多宠中准确归属为 Mochi，同步记入档案。', tone: 'cyan' },
              { src: 'AI Track', ai: 'Litter Box Pro', title: '09:42 同步如厕与体重', desc: '停留 1 分 45 秒 · 体重 4.35 kg，跨设备无缝并入同一时间线。', tone: 'brand' },
            ],
            rightBubbles: [
              { src: '14 天个人基线', ai: 'AI Track', title: '自动对比它自己的正常水平', desc: '采用完整自然日对比过去 14 天均值，不拿半天数据误报。', tone: 'cyan' },
              { src: 'AI Guard 异常预警', ai: '-43% 提醒', title: '近 3 天饮水持续偏少', desc: '红标异常高亮并附对应视频回放与如厕上下文，提醒更有依据。', tone: 'warn' },
            ],
          },
          {
            id: 'charlie', slot: 2, emoji: '🐾', name: 'Charlie', role: '单机开启',
            syncChip: 'YUNO 单机即可运行',
            summaryTitle: 'Charlie · 单设备宠物档案',
            badge: '节律稳定', badgeTone: 'ok',
            metrics: [
              { label: '早晚进食', val: '2 / 2', tone: 'normal' },
              { label: '视觉饮水', val: '5 次', tone: 'normal' },
              { label: '活跃片段', val: '4 段', tone: 'normal' },
            ],
            events: [
              { time: '07:50', dot: 'ok', title: '早餐按量吃完 · 速度正常', method: 'AI Feed · 定时定量出粮', src: 'AI Feed', isAi: false },
              { time: '10:15', dot: 'ok', title: '视觉识别饮水 · 约 40 秒', method: 'AI Track · 视觉判断饮水', src: 'YUNO', isAi: true },
              { time: '14:30', dot: 'ok', title: '午后独处巡视与安稳午睡入档', method: 'AI Moments · 高光抓拍', src: 'AI Moments', isAi: true },
              { time: '18:00', dot: 'ok', title: '晚餐完成 · 听到远程语音摇尾回应', method: '双向语音互动 + 归档', src: 'AI Diary', isAi: false },
            ],
            chartTitle: 'Charlie 截至 18:00 日间活跃度',
            chartBadge: '处于正常区间',
            chartTone: 'ok',
            caliber: '严谨口径：截至 18:00 对比过去 14 天同时间段均值',
            baselinePct: 62, baselineTxt: '同时段基线',
            points: [
              { day: '周一', val: 68, pct: 68, warn: false },
              { day: '周二', val: 64, pct: 64, warn: false },
              { day: '周三', val: 74, pct: 74, warn: false },
              { day: '周四', val: 60, pct: 60, warn: false },
              { day: '周五', val: 66, pct: 66, warn: false },
              { day: '周六', val: 70, pct: 70, warn: false },
              { day: '今天', val: 63, pct: 63, warn: false },
            ],
            trendNote: '单设备起步同样完整——仅用一台 YUNO 即可稳定记录 Charlie 的进食节奏、视觉饮水、独处活跃度与每日 AI 日记。',
            alertTag: 'AI Guard · 今日健康稳定',
            alertTone: 'ok',
            alertTitle: '今日吃喝与独处活跃度均在 Charlie 个人正常区间',
            alertDesc: '截至 18:00 共记录 2 次规律进食与 5 次视觉饮水，无反常焦躁踱步或长时间异常静卧。',
            alertAdvice: '照护建议：状态良好！点击下方 AI Diary 即可回看它下午听到你语音后热情回应的瞬间。',
            diaryTitle: 'Charlie 今日 AI 日记 · 4 段高光（01:19）',
            diaryDesc: '“听到手机里的呼唤立刻跑到镜头前歪头回应，今天也是乖乖等主人回家的好伙伴。”',
            diaryClips: [
              { time: '07:50', label: '早餐开饭开心小跑', dur: '0:15' },
              { time: '10:15', label: '水碗旁畅快饮水打卡', dur: '0:18' },
              { time: '14:30', label: '客厅巡视后回窝午睡', dur: '0:22' },
              { time: '18:00', label: '听到远程语音歪头回应', dur: '0:24' },
            ],
            leftBubbles: [
              { src: 'AI Feed', ai: '单机起步', title: '无需买全套也能开启 AI Care', desc: '一台 YUNO 即可打通吃喝识别、独处观察与成长日记。', tone: 'brand' },
              { src: 'AI Track', ai: '视觉饮水', title: '10:15 记录饮水 40 秒', desc: '水碗置于镜头视野内，由视觉算法自动记录每次喝水。', tone: 'cyan' },
            ],
            rightBubbles: [
              { src: '同时段严格比对', ai: 'AI Track', title: '截至 18:00 对比 14 天同时段', desc: '剔除“白天还没过完”的统计误差，趋势判断更可信。', tone: 'cyan' },
              { src: 'AI Diary', ai: 'AI Moments', title: '上班不错过可爱瞬间', desc: '自动剪辑 4 段互动与等门高光（共 01:19），下班路上轻松看完。', tone: 'brand' },
            ],
          },
          {
            id: 'multipet', slot: 3, emoji: '🐾', name: '多宠同屋', role: '个体分账',
            syncChip: 'Asteria 多宠自动分档',
            summaryTitle: 'Mochi & Nori · 同屋分账视图',
            badge: 'Nori 食欲偏低', badgeTone: 'danger',
            metrics: [
              { label: 'Mochi 进食', val: '4 次', tone: 'normal' },
              { label: 'Nori 进食', val: '2 次', tone: 'danger' },
              { label: '个体准确归属', val: '100%', tone: 'normal' },
            ],
            events: [
              { time: '08:15', dot: 'ok', title: 'Mochi 进食 18g（外观特征匹配）', method: 'AI Recognition · 宠物 1', src: 'AI Recognition', isAi: true },
              { time: '08:28', dot: 'warn', title: 'Nori 靠近闻嗅后离开，未进食', method: 'AI Guard · 闻粮未食记录', src: 'AI Guard', isAi: false },
              { time: '12:40', dot: 'danger', title: 'Nori 进食 12g（偏少，独立入档）', method: 'AI Recognition · 宠物 2', src: 'YUNO', isAi: true },
              { time: '17:55', dot: 'ok', title: '两只同框：Mochi 先吃，Nori 后饮水', method: '多宠同框实时拆解', src: 'AI Track', isAi: true },
            ],
            chartTitle: 'Nori 近 7 个完整日独立进食趋势',
            chartBadge: '连续 3 日偏低',
            chartTone: 'danger',
            caliber: '严谨口径：同一台喂食器自动拆出 Nori 独立 14 天基线（3.5 次/天，满刻度 5.0）',
            baselinePct: 70, baselineTxt: 'Nori 基线 3.5',
            points: [
              { day: '周一', val: 3.6, pct: 72, warn: false },
              { day: '周二', val: 3.5, pct: 70, warn: false },
              { day: '周三', val: 3.4, pct: 68, warn: false },
              { day: '周四', val: 3.2, pct: 64, warn: false },
              { day: '周五', val: 2.5, pct: 50, warn: true },
              { day: '周六', val: 2.2, pct: 44, warn: true },
              { day: '昨日', val: 2.0, pct: 40, warn: true },
            ],
            trendNote: '碗里每天都在空，但 Asteria 拆开档案后立刻看出：Mochi 维持 4 餐/天，而 Nori 连续 3 天进食次数明显减少。',
            alertTag: 'AI Guard · 多宠精准预警',
            alertTone: 'danger',
            alertTitle: '发现 Nori 近期食欲下降（已排除 Mochi 抢食干扰）',
            alertDesc: '同一台 YUNO 下，Mochi 维持 4 次/天，Nori 由平日 3.5 次降至昨日 2.0 次并多次闻粮离开。',
            alertAdvice: '照护建议：尝试分开点位投喂或检查 Nori 口腔与换粮适应情况，已截取闻粮片段供查看。',
            diaryTitle: '多宠同框日记 · 各自独立相册',
            diaryDesc: '“同一段 15 秒视频里两只宠物同时入镜，App 已自动分别归入 Mochi 和 Nori 的个人成长册。”',
            diaryClips: [
              { time: '08:28', label: 'Nori 靠近食盆闻嗅后离开', dur: '0:14' },
              { time: '12:40', label: 'Nori 少量进食 12g 归档', dur: '0:19' },
              { time: '17:55', label: '多宠同框：Mochi 进食 · Nori 饮水', dur: '0:15' },
            ],
            leftBubbles: [
              { src: 'AI Recognition', ai: '多宠三色分框', title: '碗空了，到底是谁吃的？', desc: 'Asteria 视觉识别 + 称重归档，彻底消除多宠盲区。', tone: 'cyan' },
              { src: 'AI Track', ai: '同框拆解', title: '17:55 同时记录两只行为', desc: '单台设备即可区分同屋多只宠物，各写各的时间线。', tone: 'brand' },
            ],
            rightBubbles: [
              { src: 'AI Guard 精准预警', ai: '拒绝掩盖', title: '只给真正变化的那只告警', desc: '不会因为另一只吃得多，就掩盖了挑食伙伴的真实下降。', tone: 'warn' },
              { src: 'AI Diary 独立相册', ai: '专属成长册', title: '点头像一键切换各自视图', desc: '每一只宠物都有自己的习惯曲线、提醒与每日 AI 日记。', tone: 'cyan' },
            ],
          },
        ],
      },
      en: {
        pets: [
          {
            id: 'mochi', slot: 1, emoji: '🐾', name: 'Mochi', role: '2-Device',
            syncChip: 'YUNO + Pro Synced',
            summaryTitle: 'Mochi · Cross-Device Pet Profile',
            badge: 'Drinks -43%', badgeTone: 'danger',
            metrics: [
              { label: 'Meals by 6PM', val: '4', tone: 'normal' },
              { label: 'Vision Drinks', val: '2', tone: 'danger' },
              { label: 'Weight', val: '4.35kg', tone: 'normal' },
            ],
            events: [
              { time: '08:15', dot: 'ok', title: 'Ate 18g · 3m 10s meal', method: 'AI Recognition · Pet ID', src: 'AI Feed', isAi: false },
              { time: '09:42', dot: 'ok', title: 'Litter visit · 1m 45s · 4.35 kg', method: 'Weight & IR sensors', src: 'AI Track', isAi: true },
              { time: '13:20', dot: 'danger', title: 'Low drinking logged · 2.0/day 3d avg', method: 'AI Guard · Below 3.5 baseline', src: 'AI Guard', isAi: false },
              { time: '17:50', dot: 'ok', title: 'Ate 20g · Separated from Nori', method: 'Asteria Multi-Pet ID', src: 'YUNO', isAi: true },
            ],
            chartTitle: 'Mochi’s Last 7 Full Days · Drinking',
            chartBadge: '-43% Drift Alert',
            chartTone: 'danger',
            caliber: 'Caliber: Complete days vs. 14-day baseline (3.5/day, scale 0–5.0)',
            baselinePct: 70, baselineTxt: '14d avg 3.5',
            points: [
              { day: 'Mon', val: 3.6, pct: 72, warn: false },
              { day: 'Tue', val: 3.4, pct: 68, warn: false },
              { day: 'Wed', val: 3.8, pct: 76, warn: false },
              { day: 'Thu', val: 3.3, pct: 66, warn: false },
              { day: 'Fri', val: 2.2, pct: 44, warn: true },
              { day: 'Sat', val: 2.0, pct: 40, warn: true },
              { day: 'Yest', val: 1.8, pct: 36, warn: true },
            ],
            trendNote: 'Over the last 3 full days (2.2 / 2.0 / 1.8), Mochi’s vision-logged drinks averaged 2.0/day (-43% vs. 3.5 baseline), while meals and litter visits stayed normal.',
            alertTag: 'AI Guard · Drift Alert',
            alertTone: 'danger',
            alertTitle: '3-day drinking avg dropped 43% below Mochi’s baseline',
            alertDesc: 'Combining YUNO vision drinking logs with Litter Box Pro records: 2.0 drinks/day vs. 3.5 baseline, while litter visits remain steady at 3/day.',
            alertAdvice: 'Suggested care: Refresh water filter, add a little wet food at dinner, and monitor the next 48 hours.',
            diaryTitle: 'Mochi’s Daily AI Diary · 4 Clips Ready',
            diaryDesc: '“Waited right on time for YUNO breakfast, sunbathed 40 minutes by the window, and finished dinner happily.”',
            diaryClips: [
              { time: '08:15', label: 'Waiting right on time for YUNO breakfast', dur: '0:18' },
              { time: '13:20', label: 'Afternoon vision-logged drink clip (reviewable)', dur: '0:25' },
              { time: '15:10', label: 'Sunny afternoon nap by the window', dur: '0:19' },
              { time: '17:50', label: 'Taking turns with Nori at dinner', dur: '0:22' },
            ],
            leftBubbles: [
              { src: 'AI Recognition', ai: 'YUNO Vision', title: '08:15 Logged Mochi’s Meal', desc: 'Asteria identifies Mochi automatically and files the clip to her profile.', tone: 'cyan' },
              { src: 'AI Track', ai: 'Litter Box Pro', title: '09:42 Synced Visit & Weight', desc: '1m 45s visit · 4.35 kg merged seamlessly into the same timeline.', tone: 'brand' },
            ],
            rightBubbles: [
              { src: '14-Day Baseline', ai: 'AI Track', title: 'Compared to Her Own Normal', desc: 'Uses full calendar days against a 14-day personal average to avoid false alarms.', tone: 'cyan' },
              { src: 'AI Guard Alert', ai: '-43% Flag', title: '3 Straight Days Below Normal', desc: 'Highlighted in alert red with attached video clips and litter context.', tone: 'warn' },
            ],
          },
          {
            id: 'charlie', slot: 2, emoji: '🐾', name: 'Charlie', role: 'Single Unit',
            syncChip: 'Single YUNO Ready',
            summaryTitle: 'Charlie · Single-Device Pet Profile',
            badge: 'On Track', badgeTone: 'ok',
            metrics: [
              { label: 'Meals', val: '2 / 2', tone: 'normal' },
              { label: 'Vision Drinks', val: '5', tone: 'normal' },
              { label: 'Highlights', val: '4 clips', tone: 'normal' },
            ],
            events: [
              { time: '07:50', dot: 'ok', title: 'Finished breakfast at steady pace', method: 'AI Feed · Scheduled meal', src: 'AI Feed', isAi: false },
              { time: '10:15', dot: 'ok', title: 'Vision-logged drinking · ~40s', method: 'AI Track · Vision drinking ID', src: 'YUNO', isAi: true },
              { time: '14:30', dot: 'ok', title: 'Living room patrol & cozy nap saved', method: 'AI Moments · Auto capture', src: 'AI Moments', isAi: true },
              { time: '18:00', dot: 'ok', title: 'Dinner complete · Tail-wagging voice reply', method: 'Two-way voice + log', src: 'AI Diary', isAi: false },
            ],
            chartTitle: 'Charlie’s Daytime Activity Through 18:00',
            chartBadge: 'Within Normal',
            chartTone: 'ok',
            caliber: 'Caliber: Through 18:00 vs. prior 14-day same-window average',
            baselinePct: 62, baselineTxt: 'Window avg',
            points: [
              { day: 'Mon', val: 68, pct: 68, warn: false },
              { day: 'Tue', val: 64, pct: 64, warn: false },
              { day: 'Wed', val: 74, pct: 74, warn: false },
              { day: 'Thu', val: 60, pct: 60, warn: false },
              { day: 'Fri', val: 66, pct: 66, warn: false },
              { day: 'Sat', val: 70, pct: 70, warn: false },
              { day: 'Today', val: 63, pct: 63, warn: false },
            ],
            trendNote: 'Start with just one device—a single YUNO unlocks meal tracking, vision drinking detection, solo activity trends, and daily AI diaries.',
            alertTag: 'AI Guard · Healthy Routine',
            alertTone: 'ok',
            alertTitle: 'Eating, drinking & daytime activity all match Charlie’s normal',
            alertDesc: 'Through 18:00, Charlie completed both meals and 5 vision-detected drinks with relaxed afternoon naps.',
            alertAdvice: 'Tip: Everything looks great—watch Charlie’s tail-wagging voice check-in clip inside today’s AI Diary.',
            diaryTitle: 'Charlie’s Daily AI Diary · 4 Clips (01:19)',
            diaryDesc: '“Ran straight to the camera at the sound of your voice and waited calmly by the couch until evening.”',
            diaryClips: [
              { time: '07:50', label: 'Happy breakfast trot to YUNO', dur: '0:15' },
              { time: '10:15', label: 'Fresh mid-morning drink check-in', dur: '0:18' },
              { time: '14:30', label: 'Living room patrol & cozy nap', dur: '0:22' },
              { time: '18:00', label: 'Tail-wagging reply to your voice call', dur: '0:24' },
            ],
            leftBubbles: [
              { src: 'AI Feed', ai: 'Single Start', title: 'No Full Bundle Required', desc: 'One YUNO delivers complete AI Care routines right out of the box.', tone: 'brand' },
              { src: 'AI Track', ai: 'Vision Drinks', title: '10:15 Logged 40s Drink', desc: 'Place the water bowl in view and vision AI tracks every drink automatically.', tone: 'cyan' },
            ],
            rightBubbles: [
              { src: 'Same-Window Caliber', ai: 'AI Track', title: '18:00 vs. Prior 14-Day 18:00', desc: 'Fair time-matched comparisons build genuine trust in every insight.', tone: 'cyan' },
              { src: 'AI Diary', ai: 'AI Moments', title: 'Never Miss Cute Solo Moments', desc: '4 curated clips (01:19 total) ready to watch on your commute home.', tone: 'brand' },
            ],
          },
          {
            id: 'multipet', slot: 3, emoji: '🐾', name: 'Multi-Pet', role: 'Split ID',
            syncChip: 'Asteria Auto Split',
            summaryTitle: 'Mochi & Nori · Individual Split View',
            badge: 'Nori Dip Alert', badgeTone: 'danger',
            metrics: [
              { label: 'Mochi Meals', val: '4', tone: 'normal' },
              { label: 'Nori Meals', val: '2', tone: 'danger' },
              { label: 'ID Split', val: 'Auto', tone: 'normal' },
            ],
            events: [
              { time: '08:15', dot: 'ok', title: 'Mochi ate 18g (Coat profile match)', method: 'AI Recognition · Pet 1', src: 'AI Recognition', isAi: true },
              { time: '08:28', dot: 'warn', title: 'Nori sniffed bowl and walked away', method: 'AI Guard · Skipped meal', src: 'AI Guard', isAi: false },
              { time: '12:40', dot: 'danger', title: 'Nori ate 12g (Lighter meal logged)', method: 'AI Recognition · Pet 2', src: 'YUNO', isAi: true },
              { time: '17:55', dot: 'ok', title: 'Both in frame: Mochi ate, Nori drank', method: 'Simultaneous multi-pet split', src: 'AI Track', isAi: true },
            ],
            chartTitle: 'Nori’s Last 7 Full Days · Separate Meals',
            chartBadge: '3-Day Appetite Dip',
            chartTone: 'danger',
            caliber: 'Caliber: Nori’s independent 14-day baseline from shared feeder (3.5/day, scale 0–5.0)',
            baselinePct: 70, baselineTxt: 'Nori avg 3.5',
            points: [
              { day: 'Mon', val: 3.6, pct: 72, warn: false },
              { day: 'Tue', val: 3.5, pct: 70, warn: false },
              { day: 'Wed', val: 3.4, pct: 68, warn: false },
              { day: 'Thu', val: 3.2, pct: 64, warn: false },
              { day: 'Fri', val: 2.5, pct: 50, warn: true },
              { day: 'Sat', val: 2.2, pct: 44, warn: true },
              { day: 'Yest', val: 2.0, pct: 40, warn: true },
            ],
            trendNote: 'Even when the bowl looks empty every night, Asteria separates each pet—revealing Mochi’s steady appetite while Nori skipped meals.',
            alertTag: 'AI Guard · Multi-Pet Alert',
            alertTone: 'danger',
            alertTitle: 'Nori’s appetite dipped while Mochi stayed steady',
            alertDesc: 'From one shared YUNO: Mochi stayed at 4 meals/day, whereas Nori dropped from 3.5 to 2.0/day and walked away twice.',
            alertAdvice: 'Suggested action: Review Nori’s sniff-and-leave clips, try separated feeding spots, or check dental comfort.',
            diaryTitle: 'Dual-Pet Diary · Separate Albums',
            diaryDesc: '“Both pets appeared in the same 15-second clip—the App automatically filed moments into Mochi’s and Nori’s own albums.”',
            diaryClips: [
              { time: '08:28', label: 'Nori sniffed bowl and walked away', dur: '0:14' },
              { time: '12:40', label: 'Nori ate lighter 12g meal', dur: '0:19' },
              { time: '17:55', label: 'Both in frame: Mochi ate, Nori drank', dur: '0:15' },
            ],
            leftBubbles: [
              { src: 'AI Recognition', ai: '3-Color CV ID', title: 'The Bowl Is Empty—Who Ate?', desc: 'Asteria visual ID removes guesswork in multi-pet homes.', tone: 'cyan' },
              { src: 'AI Track', ai: 'Shared Frame', title: '17:55 Both Pets Logged Separately', desc: 'One device tracks multiple pets into independent timelines.', tone: 'brand' },
            ],
            rightBubbles: [
              { src: 'AI Guard Alert', ai: 'Zero Masking', title: 'Spots the One Picky Eater', desc: 'A hungry sibling never hides another pet’s quiet appetite drop.', tone: 'warn' },
              { src: 'AI Diary', ai: 'Own Albums', title: 'Tap Avatars to Switch Instantly', desc: 'Every pet keeps their own baseline, alerts, and daily AI diary.', tone: 'cyan' },
            ],
          },
        ],
      },
    },

    /* 智能猫砂盆卡片内三型号切换数据 */
    litterModels: {
      zh: {
        sense: {
          label: 'Sense Open-Top',
          img: './assets/sense.webp',
          pitch: '全开放宽敞视野设计，消除大体型与敏感宠物的入厕压迫感，自动铲屎同时精准记录如厕与体重。',
          caps: ['开放式大空间', '多宠体重区分', '如厕频次与时长'],
          price: '$349 起',
          priceNote: '支持联购 AI Care 或套装立减',
        },
        l1: {
          label: 'Open-Top L1',
          img: './assets/l1.png',
          pitch: '新一代开放式防卡安全结构，拆洗更轻便，适合首次升级智能猫砂盆的家庭建立长期如厕健康档案。',
          caps: ['防夹开放舱', '易拆洗结构', '每日如厕趋势'],
          price: '$299 起',
          priceNote: '支持单购或搭配猫砂耗材',
        },
        pro: {
          label: 'Litter Box Pro',
          img: './assets/typro.png',
          pitch: '旗舰封闭净味舱，兼顾高效锁味、大容量集便与多宠精准称重，省心耐用。',
          caps: ['旗舰净味封闭舱', '多宠精准称重', '如厕异常提醒'],
          price: '$459 起',
          priceNote: 'Smart Care Pro Duo 核心成员',
        },
      },
      en: {
        sense: {
          label: 'Sense Open-Top',
          img: './assets/sense.webp',
          pitch: 'Wide open-top comfort for larger or cautious pets—hands-free cleaning paired with accurate litter visit and weight tracking.',
          caps: ['Open-Top Space', 'Multi-Pet Weight ID', 'Visit & Duration Logs'],
          price: 'From $349',
          priceNote: 'Eligible for AI Care & Duo bundle savings',
        },
        l1: {
          label: 'Open-Top L1',
          img: './assets/l1.png',
          pitch: 'Effortless open-top anti-pinch design with quick disassembly—an approachable start to automated litter insights.',
          caps: ['Anti-Pinch Open Design', 'Easy-Wash Drum', 'Daily Litter Trends'],
          price: 'From $299',
          priceNote: 'Available solo or with tofu litter refills',
        },
        pro: {
          label: 'Litter Box Pro',
          img: './assets/typro.png',
          pitch: 'Flagship enclosed odor-lock cabin built for multi-pet homes, combining high capacity with precision weight curves.',
          caps: ['Odor-Lock Cabin', 'Multi-Pet Weighing', 'Litter Drift Alerts'],
          price: 'From $459',
          priceNote: 'Featured in Smart Care Pro Duo',
        },
      },
    },

    /* 三层清晰电商货架（推荐起步方案 3 卡：DonutAI 1月预购 + YUNO + Pro Duo / 全部智能硬件 4 卡 / 耗材与配件 2 卡） */
    shelves: {
      zh: {
        starter: {
          guidance: '按家庭现状三档分流：不想换旧碗旧盆选 DonutAI 预购，要自动喂养选 YUNO 现货，全屋省心闭环选 Pro Duo。',
          cards: [
            {
              type: 'donut-preorder', featured: false, drawer: 'pdp-donut',
              badge: '1月预购 · 美仓中旬发货', badgeTone: 'cyan', scope: '免换旧设备入门',
              wire: 'DonutAI Camera（1/2/3 只装早鸟预购）',
              donutCaption: '35–70cm 磁吸/立放 · 不换现有旧碗旧盆',
              name: 'HHOLOVE DonutAI Camera',
              cta: '锁定早鸟预购',
            },
            {
              type: 'standard', featured: true, drawer: 'pdp-yuno',
              badge: '自动喂养 · 现货旗舰', scope: '单机起步',
              img: './assets/yuno.png', wire: 'YUNO AI Health Pet Feeder 单机图',
              name: 'YUNO AI Health Pet Feeder',
              pitch: '一台即可覆盖定时喂养、吃喝视觉识别、多宠建档与独处陪伴，基础控制永久免费，美国仓现货直发。',
              caps: ['单机完整 AI Care', '吃喝与活动识别', '四重家庭隐私保障'],
              price: '$69.99 起', priceNote: '现货直发 · 支持随单联购 AI Care', cta: '立即选购',
            },
            {
              type: 'standard', featured: false, drawer: 'pdp-bundles',
              badge: '全屋省心闭环套装', scope: '跨设备档案',
              img: './assets/bundles.png', wire: 'Smart Care Pro Duo 全屋照护套装图',
              name: 'Smart Care Pro Duo',
              pitch: '视觉喂食器 + 智能猫砂盆一次配齐，让吃喝记录与如厕体重曲线自动汇入同一宠物档案。',
              caps: ['跨设备完整档案', '进食与视觉饮水', '如厕与体重追踪'],
              price: '套装立省方案', priceNote: '可选封闭 Pro 或开放式砂盆组合', cta: '立即选购',
            },
          ],
        },
        hardware: {
          guidance: '全系主力智能硬件一览：现货主机与 DonutAI 1 月预购同屏对比，单机起步未来随时扩展并入同一档案。',
          cards: [
            {
              type: 'standard', featured: false, drawer: 'pdp-yuno',
              badge: 'AI 喂食旗舰 · 现货', scope: '定时喂食 + 看护',
              img: './assets/yuno.png', wire: 'YUNO 主图',
              name: 'YUNO AI Health Pet Feeder',
              pitch: '定时喂养、吃喝视觉识别、多宠独立档案与独处陪伴的核心入口设备。',
              caps: ['智能喂食', '视觉饮水追踪', '多宠个体档案'],
              price: '$69.99 起', priceNote: '基础喂养与看护永久免费', cta: '了解并选购',
            },
            {
              type: 'litter-switcher', featured: false, drawer: 'pdp-litter',
              badge: '智能猫砂盆 · 可切型号', scope: '自动净味与称重',
              name: '智能猫砂盆系列', cta: '了解并选购',
            },
            {
              type: 'standard', featured: false, drawer: 'pdp-ositter',
              badge: '2K 广角陪伴 · 现货', scope: '360° 全屋视角',
              img: './assets/ositter.webp', wire: 'HHOLOVE O Sitter 主图',
              name: 'HHOLOVE O Sitter',
              pitch: '360° 广角高清视觉陪伴与自动出粮，随时看清独处日常并自动剪辑每日高光。',
              caps: ['360° 广角看宠', 'AI Feed', 'AI Diary'],
              price: '$149 起', priceNote: '基础喂养与实时画面永久免费', cta: '了解并选购',
            },
            {
              type: 'donut-preorder', featured: false, drawer: 'pdp-donut',
              badge: '1月预购 · 美仓中旬发货', badgeTone: 'cyan', scope: '免换旧设备',
              wire: 'DonutAI Camera（1/2/3 只装早鸟预购）',
              donutCaption: '35–70cm 磁吸/立放 · 不换现有旧碗旧盆',
              name: 'HHOLOVE DonutAI Camera',
              cta: '锁定早鸟预购',
            },
          ],
        },
        supplies: {
          guidance: '老用户高频复购耗材与日常配件专区：按期配送省心省力，循环活水饮水机推荐搭 DonutAI 组成喂水监测闭环。',
          cards: [
            {
              type: 'standard', featured: false, drawer: 'supplies',
              badge: '老客高频复购', scope: '砂盆耗材',
              img: './assets/tofu-litter.png', wire: '混合豆腐猫砂与耗材主图',
              name: '混合豆腐猫砂 & 官方耗材',
              pitch: '专为 HHOLOVE 智能猫砂盆调配的低尘快团混合豆腐砂、专用集便袋与除味配件。',
              caps: ['低尘快团不粘底', '专机适配集便袋', '支持订阅按期送'],
              price: '支持按期配送', priceNote: '美/欧/日站点均提供官方组合装', cta: '选购耗材',
            },
            {
              type: 'standard', featured: false, drawer: 'pdp-fountain',
              badge: '循环活水配件', scope: '推荐搭 DonutAI',
              img: './assets/water.png', wire: 'HHOLOVE 循环活水饮水机主图',
              name: 'HHOLOVE 循环活水饮水机',
              pitch: '静音循环活水与多重滤芯净水，让爱宠每天喝上洁净流动水；搭配 DonutAI 或 YUNO 即可连成完整喂水监测闭环。',
              honestNote: '透明口径：饮水机负责静音循环净水；个体饮水频次由 YUNO / O Sitter / DonutAI 等视觉设备协同判断记录。',
              caps: ['静音流动活水', '多重滤芯净水', '搭 DonutAI 建饮水曲线'],
              price: '$49 起', priceNote: '含官方滤芯定期复购入口', cta: '了解并选购',
            },
          ],
        },
      },
      en: {
        starter: {
          guidance: 'Three zero-overlap starting paths: keep existing gear with DonutAI Pre-Order, upgrade auto-feeding with YUNO, or get the full-home loop.',
          cards: [
            {
              type: 'donut-preorder', featured: false, drawer: 'pdp-donut',
              badge: 'Pre-Order · Mid-Jan US', badgeTone: 'cyan', scope: 'Keep Existing Gear',
              wire: 'DonutAI Camera (1/2/3-Pack Mid-Jan Pre-Order)',
              donutCaption: '35–70cm flexible mount · Keep existing bowls & boxes',
              name: 'HHOLOVE DonutAI Camera',
              cta: 'Reserve Pre-Order',
            },
            {
              type: 'standard', featured: true, drawer: 'pdp-yuno',
              badge: 'Auto Feeding · In Stock', scope: 'Single-Device Start',
              img: './assets/yuno.png', wire: 'YUNO AI Health Pet Feeder Visual',
              name: 'YUNO AI Health Pet Feeder',
              pitch: 'One device unlocks scheduled feeding, vision meal & drink tracking, multi-pet ID, and calming voice check-ins—core App free forever.',
              caps: ['Single-Device AI Care', 'Vision Eating & Drinking', '4-Layer Home Privacy'],
              price: 'From $69.99', priceNote: 'In stock · Solo or bundled with AI Care', cta: 'Shop Now',
            },
            {
              type: 'standard', featured: false, drawer: 'pdp-bundles',
              badge: 'Complete Home Loop', scope: 'Cross-Device Profile',
              img: './assets/bundles.png', wire: 'Smart Care Pro Duo Visual',
              name: 'Smart Care Pro Duo',
              pitch: 'Pair our AI vision feeder with a smart litter box so meals, vision-logged drinks, litter habits, and weight converge in one profile.',
              caps: ['Cross-Device Profile', 'Eating & Vision Drinks', 'Litter & Weight Curves'],
              price: 'Bundle Savings', priceNote: 'Available with enclosed Pro or open-top box', cta: 'Shop Now',
            },
          ],
        },
        hardware: {
          guidance: 'Compare every core smart device side-by-side—start with one and expand anytime into the same pet profile.',
          cards: [
            {
              type: 'standard', featured: false, drawer: 'pdp-yuno',
              badge: 'Flagship AI Feeder · In Stock', scope: 'Feeding + Vision',
              img: './assets/yuno.png', wire: 'YUNO Visual',
              name: 'YUNO AI Health Pet Feeder',
              pitch: 'All-in-one feeder, vision meal/drink tracker, multi-pet ID hub, and solo-time companion.',
              caps: ['Smart Feeding', 'Vision Hydration', 'Multi-Pet Profiles'],
              price: 'From $69.99', priceNote: 'Core feeding & live view free forever', cta: 'Explore & Shop',
            },
            {
              type: 'litter-switcher', featured: false, drawer: 'pdp-litter',
              badge: 'Smart Litter · Switch Models', scope: 'Auto-Clean & Weight',
              name: 'Smart Litter Boxes', cta: 'Explore & Shop',
            },
            {
              type: 'standard', featured: false, drawer: 'pdp-ositter',
              badge: '2K Companion · In Stock', scope: '360° Wide View',
              img: './assets/ositter.webp', wire: 'HHOLOVE O Sitter Visual',
              name: 'HHOLOVE O Sitter',
              pitch: '360° wide-angle live view and scheduled portions paired with automatic daily highlight clips.',
              caps: ['360° Live View', 'AI Feed', 'AI Diary'],
              price: 'From $149', priceNote: 'Core feeding & live view free forever', cta: 'Explore & Shop',
            },
            {
              type: 'donut-preorder', featured: false, drawer: 'pdp-donut',
              badge: 'Pre-Order · Mid-Jan US', badgeTone: 'cyan', scope: 'Keep Existing Gear',
              wire: 'DonutAI Camera (1/2/3-Pack Mid-Jan Pre-Order)',
              donutCaption: '35–70cm flexible mount · Keep existing bowls & boxes',
              name: 'HHOLOVE DonutAI Camera',
              cta: 'Reserve Pre-Order',
            },
          ],
        },
        supplies: {
          guidance: 'Everyday refills and hydration accessories for HHOLOVE homes—pair Water Fountain with DonutAI for a full hydration loop.',
          cards: [
            {
              type: 'standard', featured: false, drawer: 'supplies',
              badge: 'Owner Refills', scope: 'Litter Supplies',
              img: './assets/tofu-litter.png', wire: 'Tofu Blend Litter & Supplies Visual',
              name: 'Tofu Blend Litter & Refills',
              pitch: 'Low-dust, fast-clumping tofu blend litter tuned for HHOLOVE litter boxes, plus tailored waste liners and odor refills.',
              caps: ['Low-Dust Clumping', 'Tailored Liners', 'Easy Repeat Orders'],
              price: 'Refill & Subscribe', priceNote: 'Fast restock packs across US / EU / JP', cta: 'Shop Refills',
            },
            {
              type: 'standard', featured: false, drawer: 'pdp-fountain',
              badge: 'Hydration Accessory', scope: 'Pairs with DonutAI',
              img: './assets/water.png', wire: 'HHOLOVE Water Fountain Visual',
              name: 'HHOLOVE Water Fountain',
              pitch: 'Whisper-quiet circulating water with multi-stage filtration; pair with DonutAI Camera or YUNO to unlock automatic drinking trends.',
              honestNote: 'Transparent scope: Delivers filtered circulating water; per-pet drinking logs are captured via vision devices (YUNO / O Sitter / DonutAI).',
              caps: ['Circulating Fresh Water', 'Multi-Stage Filter', 'Pairs with DonutAI'],
              price: 'From $49', priceNote: 'Official replacement filters available', cta: 'Explore & Shop',
            },
          ],
        },
      },
    },

    /* 3 个“发现前 → AI 信号 → 主人行动”强共鸣家庭故事 */
    stories: {
      zh: [
        {
          tag: '跨设备闭环', gear: 'YUNO + Litter Box Pro',
          title: '比肉眼早四天，留意到爱宠饮水减少与如厕变久',
          before: ['发现前', '平时上班早出晚归，只知道粮碗空了、砂盆也干净，很难发现细微变化。'],
          signal: ['AI Guard 看到的信号', 'App 连续 3 天提示饮水频次低于 14 天基线，同时单次如厕停留从 50 秒升至 2 分 10 秒。'],
          action: ['主人的照护行动', '带着手机里的 2 周趋势截图提前去医院检查，在轻度泌尿结晶阶段就通过换湿粮顺利调理好。'],
          author: '小林 · Mochi（3 岁）',
          drawer: 'story-detail',
        },
        {
          tag: '单机照护', gear: 'YUNO 单机',
          title: '加班不敢出门，现在一台喂食器让我安心看懂它的白天',
          before: ['发现前', '以前装普通监控总要逐段拖动进度条，工作一忙根本来不及回看。'],
          signal: ['AI Track 看到的信号', 'YUNO 自动归类早晚进食、视觉饮水与独处活跃时段，发现午后偏安静时推送了 20 秒片段。'],
          action: ['主人的照护行动', '午休远程语音安抚并定时投喂小份加餐，晚上下班还能 1 分钟出头看完专属 AI Diary。'],
          author: 'Jason · Charlie（2 岁）',
          drawer: 'story-detail',
        },
        {
          tag: '多宠精准区分', gear: 'YUNO Double',
          title: '两只共用食盆，终于发现其实是 Nori 悄悄挑食',
          before: ['发现前', '家里两只宠物每天口粮都会吃完，一直以为两只胃口都很好。'],
          signal: ['AI Recognition 看到的信号', 'Asteria 拆开个体档案后提示：Mochi 一天吃 4 餐，Nori 连续 3 天闻完就走、只吃 1–2 餐。'],
          action: ['主人的照护行动', '立刻检查发现 Nori 轻微牙龈发炎，分点喂食并配合涂药后，一周内体重和食量恢复平稳。'],
          author: 'Hannah · 多宠家庭（Mochi & Nori）',
          drawer: 'story-detail',
        },
      ],
      en: [
        {
          tag: '2-Device Loop', gear: 'YUNO + Litter Box Pro',
          title: 'Spotted a hydration drop and longer litter visits four days earlier',
          before: ['Before', 'Working long hours, the bowl looked empty and the box stayed clean—subtle changes went unnoticed.'],
          signal: ['AI Guard Signal', '3 straight days below Mochi’s 14-day drinking baseline while litter visit duration crept from 50s to 2m 10s.'],
          action: ['Owner Action', 'Brought two weeks of App curves to the vet early and resolved mild urinary crystals smoothly with wet food.'],
          author: 'Lin · Mochi (3 yrs)',
          drawer: 'story-detail',
        },
        {
          tag: 'Single-Device Care', gear: 'Single YUNO',
          title: 'Stopped scrubbing hours of camera footage during busy workdays',
          before: ['Before', 'Standard pet cameras dumped endless motion clips that nobody had time to review at work.'],
          signal: ['AI Track Signal', 'One YUNO logged meals, vision-detected drinks, and daytime activity, surfacing a 20s clip when Charlie seemed extra quiet.'],
          action: ['Owner Action', 'Checked in with two-way voice at lunch, dispensed a small snack, and watched Charlie’s AI Diary on the train home.'],
          author: 'Jason · Charlie (2 yrs)',
          drawer: 'story-detail',
        },
        {
          tag: 'Multi-Pet Clarity', gear: 'YUNO Double',
          title: 'The bowl emptied every day—Asteria revealed who stopped eating',
          before: ['Before', 'With two pets sharing meals, total kibble consumed looked totally fine from the outside.'],
          signal: ['AI Recognition Signal', 'Asteria split individual profiles showing Mochi eating 4x/day while Nori sniffed and walked away for 3 days.'],
          action: ['Owner Action', 'Checked Nori’s gums, spotted mild irritation early, separated feeding stations, and saw appetite rebound in a week.'],
          author: 'Hannah · Mochi & Nori',
          drawer: 'story-detail',
        },
      ],
    },

    /* 5 条直面转化卡点的 FAQ（价格统一读取 PRICING_CONFIG） */
    faqs: {
      zh: [
        {
          q: '买回设备后，不订阅 AI Care 还能正常使用吗？免费和付费到底差在哪？',
          a: `完全可以。随设备永久免费的 HHOLOVE App 基础版包含定时定量喂食、自动铲屎清洁、高清实时看宠、双向语音安抚和基础操作记录，绝不强制订阅。AI Care 是可选进阶服务：Standard（${PRICING_CONFIG.standardMonthly}/月起）包含 Asteria 多宠识别、14 天基线、核心异常提醒及 7 天云端回看与每日摘要；Premium（${PRICING_CONFIG.premiumMonthly}/月起）进一步解锁 30 天深度基线、跨设备联合洞察、30 天云端回看与完整 AI 日记。均支持随设备固定期限联购，到期不自动扣费。`,
        },
        {
          q: '家里已经有食盆、水碗或猫砂盆，不想换整机也能开启 AI Care 吗？',
          a: '完全可以。DonutAI Camera 专为保留现有用品的家庭设计，35–70cm 磁吸或立放即可守住如厕、喂食、喂水三大角落（支持 1/2/3 只装，老客已有 YUNO 或智能猫砂盆也能补一颗汇入同一档案）。首批美区库存预计 1 月中旬美仓发货，现已开放早鸟预购锁权，发货前随时可退。',
        },
        {
          q: '饮水记录是靠饮水机上报，还是视觉设备判断的？',
          a: '我们如实透明说明：目前个体饮水行为是由具备视觉能力的设备（如 YUNO、O Sitter 及 DonutAI Camera）在镜头视野内通过视觉算法识别并归属到单只宠物档案；HHOLOVE 循环活水饮水机负责提供静音过滤活水，与视觉设备搭配摆放在视野内即可自动连成饮水频次趋势。',
        },
        {
          q: '家里养了多只宠物，怎么区分到底是谁吃的？',
          a: '由自研 Asteria™ 个体与行为识别引擎解决。喂食与陪伴类视觉设备通过毛色与外观特征区分同屋每只宠物，智能猫砂盆通过重量区间与识别归档，系统会自动把来自不同设备的记录汇总到各自独立的宠物名下。',
        },
        {
          q: '带摄像头的设备放在客厅，家人的日常隐私安全吗？',
          a: 'HHOLOVE 将家庭隐私作为底层设计原则，通过 ISO27001、ISO27018 与 GDPR 隐私安全标准：提供「只识宠不识人」模型边界、端侧人像实时像素打码、镜头一键旋转收入机身的物理遮蔽，以及按回家时间自动开启的定时隐私休眠四重保障。',
        },
      ],
      en: [
        {
          q: 'Do I have to pay for AI Care to use the hardware? What is free forever?',
          a: `Never required. HHOLOVE App Core is free forever with every device—covering scheduled feeding, automatic litter cleaning, HD live view, two-way audio, and essential logs. Optional AI Care scales cleanly by tier: Standard (from ${PRICING_CONFIG.standardMonthly}/mo) includes Asteria multi-pet ID, 14-day baselines, core alerts, and 7-day clips with daily summaries; Premium (from ${PRICING_CONFIG.premiumMonthly}/mo) unlocks 30-day baselines, cross-device alerts, 30-day cloud clips, and full AI Diaries—with fixed-term bundles that never auto-renew.`,
        },
        {
          q: 'Already have bowls, a fountain, or a litter box? Can I unlock AI Care without replacing them?',
          a: 'Yes. DonutAI Camera mounts magnetically or stands 35–70cm from your current bowls, fountain, or litter box in 1/2/3-pack setups—and syncs seamlessly into existing YUNO or Smart Litter Box profiles. First US warehouse shipments dispatch Mid-Jan, with early-bird pre-order reservations open now and free cancellation anytime before dispatch.',
        },
        {
          q: 'How is pet drinking tracked—by the water fountain or by vision devices?',
          a: 'To be 100% transparent: individual pet drinking events are detected via vision-enabled devices (YUNO / O Sitter / DonutAI Camera) when the water bowl or fountain is placed in camera view. The HHOLOVE Water Fountain focuses on quiet, filtered circulating water and pairs smoothly with vision tracking.',
        },
        {
          q: 'How does HHOLOVE tell pets apart in a multi-pet home?',
          a: 'Our Asteria™ engine identifies individual pets by visual traits on camera devices, while smart litter boxes separate pets by weight signatures. Events from every connected device flow automatically into each pet’s own profile.',
        },
        {
          q: 'Is my family’s privacy protected with an indoor pet camera?',
          a: 'Yes—backed by ISO27001, ISO27018, and GDPR standards, privacy is built from hardware to AI: pet-only vision modeling, real-time on-device human pixel blur, a physical lens shield that rotates inside the body, and scheduled home sleep modes.',
        },
      ],
    },

    /* 顶部 4 主入口 Mega Menu（选购第一顺位，参考 PETKIT 左品类列表 + 右 3 单品配置大卡） */
    mega: {
      zh: {
        shop: {
          layout: 'petkit-showcase',
          collectionHeading: '品类与套装',
          collections: [
            { label: 'DonutAI Camera', badge: '1月预购', badgeTone: 'new', drawer: 'pdp-donut' },
            { label: '智能猫砂盆', drawer: 'pdp-litter' },
            { label: '智能喂食器', drawer: 'pdp-yuno' },
            { label: '循环活水饮水机', drawer: 'pdp-fountain' },
            { label: '全屋与多宠套装', badge: '立省', badgeTone: 'sale', drawer: 'pdp-bundles' },
            { label: '猫砂与日常耗材', drawer: 'supplies' },
            { label: '设备能力对比', drawer: 'compare-devices' },
            { label: '选购全部设备', href: '#devices' },
          ],
          featuredCards: [
            {
              title: '智能猫砂盆系列',
              tag: '热销推荐',
              img: './assets/scene-litter.jpg',
              wireDesc: '单品配置位 01 · Sense Open-Top / L1 / Pro',
              drawer: 'pdp-litter',
            },
            {
              title: '循环活水饮水机',
              tag: '静音活水',
              img: './assets/scene-drinking.jpg',
              wireDesc: '单品配置位 02 · HHOLOVE Water Fountain',
              drawer: 'pdp-fountain',
            },
            {
              title: 'YUNO AI 喂食器',
              tag: 'AI 旗舰',
              img: './assets/scene-eating.jpg',
              wireDesc: '单品配置位 03 · YUNO AI Health Pet Feeder',
              drawer: 'pdp-yuno',
            },
          ],
        },
        care: {
          title: '三大场景的 AI 能力',
          desc: '在如厕、喂食、喂水三大日常里，用个体识别、14 天习惯基线与异常预警读懂每只宠物。',
          twoCols: true,
          cols: [
            {
              heading: '三大日常场景 AI 能力',
              items: [
                { label: '如厕 AI 能力', sub: '如厕频次、停留时长、体重基线与异常停留预警', drawer: 'scene-toileting' },
                { label: '喂食 AI 能力', sub: '无项圈多宠进食识别、节律分析与挑食下滑预警', drawer: 'scene-feeding' },
                { label: '喂水 AI 能力', sub: '视觉饮水频次追踪、14 天基线与连续少饮预警', drawer: 'scene-drinking' },
              ],
            },
            {
              heading: '贯穿全部场景的通用能力',
              items: [
                { label: 'AI Recognition · 多宠个体识别', sub: 'Asteria 区分同屋每只宠物并独立建档', href: '#app-experience' },
                { label: 'AI Track & Guard · 基线与提醒', sub: '在竖屏手机样机中实时体验三层视图', href: '#app-experience' },
                { label: '查看二期场景专题页蓝图', sub: 'SEO 与广告投放落地页统一模板', drawer: 'blueprint' },
              ],
            },
          ],
        },
        aicare: {
          title: 'HHOLOVE AI Care & App',
          desc: '透明呈现免费 App 基础功能与 AI Care 持续照护权益，消除订阅顾虑。',
          twoCols: true,
          cols: [
            {
              heading: '统一服务与透明权益',
              items: [
                { label: 'AI Care 服务总览（/pages/ai-features）', sub: 'Phase 1 优先重构：服务主张与价值体系', drawer: 'page-ai-care' },
                { label: '免费 App vs Standard / Premium 对比', sub: '含联购定价、Cart 6 档切换与到期不自动扣费', drawer: 'plans-matrix' },
              ],
            },
            {
              heading: 'App 个体档案体验',
              items: [
                { label: '在首页试玩竖屏 App 样机', sub: '切换跨设备档案 / 单机起步 / 多宠同屋视图', href: '#app-experience' },
                { label: 'App 体验页蓝图（/pages/app-features）', sub: 'Phase 1 优先重构：以每只宠物为入口', drawer: 'page-app' },
              ],
            },
          ],
        },
        why: {
          title: '为什么选择 HHOLOVE',
          desc: '以每只宠物为中心：Asteria 四层协同、兽医临床视角与 ISO/GDPR 隐私承诺。',
          twoCols: true,
          cols: [
            {
              heading: '品牌与技术原理',
              items: [
                { label: 'Asteria™ 四层闭环与运作原理', sub: '硬件 → Asteria → AI Care → App 分工', drawer: 'asteria-privacy' },
                { label: '全站信息架构与 Phase 1–3 蓝图', sub: '合体定稿说明与 Shopify 上线排期', drawer: 'blueprint' },
              ],
            },
            {
              heading: '隐私与真实背书',
              items: [
                { label: '暖夜四重家庭隐私保护承诺', sub: '端侧人像打码 + 仅宠物橙框 + ISO/GDPR', href: '#trust' },
                { label: '全球信任数据、兽医观点与家庭故事', sub: '40+ 国家 · 150,000+ 家庭 · 红点奖', href: '#trust' },
                { label: 'YUNO 红人流与 Cart 换购上线实绩', sub: '已上线美区 Live Theme 的转化组件参考', drawer: 'cart-flow' },
              ],
            },
          ],
        },
      },
      en: {
        shop: {
          layout: 'petkit-showcase',
          collectionHeading: 'Collection',
          collections: [
            { label: 'DonutAI Camera', badge: 'Pre-Order', badgeTone: 'new', drawer: 'pdp-donut' },
            { label: 'Litter Boxes', drawer: 'pdp-litter' },
            { label: 'Feeders', drawer: 'pdp-yuno' },
            { label: 'Fountains', drawer: 'pdp-fountain' },
            { label: 'Bundles', badge: 'Save', badgeTone: 'sale', drawer: 'pdp-bundles' },
            { label: 'Litter & Refills', drawer: 'supplies' },
            { label: 'Compare Devices', drawer: 'compare-devices' },
            { label: 'Shop All', href: '#devices' },
          ],
          featuredCards: [
            {
              title: 'Smart Litter Boxes',
              tag: 'Best Sellers',
              img: './assets/scene-litter.jpg',
              wireDesc: 'Featured Product Slot 01 · Sense / L1 / Pro',
              drawer: 'pdp-litter',
            },
            {
              title: 'Water Fountain',
              tag: 'Fresh Hydration',
              img: './assets/scene-drinking.jpg',
              wireDesc: 'Featured Product Slot 02 · Circulating Fountain',
              drawer: 'pdp-fountain',
            },
            {
              title: 'YUNO AI Feeder',
              tag: 'Flagship AI',
              img: './assets/scene-eating.jpg',
              wireDesc: 'Featured Product Slot 03 · YUNO AI Health Pet Feeder',
              drawer: 'pdp-yuno',
            },
          ],
        },
        care: {
          title: 'AI Capabilities Across 3 Scenarios',
          desc: 'Individual pet ID, 14-day personal baselines, and early drift alerts across litter, feeding, and hydration.',
          twoCols: true,
          cols: [
            {
              heading: 'Scenario AI Capabilities',
              items: [
                { label: 'Litter AI', sub: 'Visit count, duration, weight baselines & stay drift alerts', drawer: 'scene-toileting' },
                { label: 'Feeding AI', sub: 'Collar-free multi-pet meal ID, rhythm trends & skip alerts', drawer: 'scene-feeding' },
                { label: 'Hydration AI', sub: 'Vision drinking detection, 14-day curves & multi-day drop alerts', drawer: 'scene-drinking' },
              ],
            },
            {
              heading: 'Cross-Scenario Capabilities',
              items: [
                { label: 'AI Recognition · Multi-Pet ID', sub: 'Asteria separates every pet at home automatically', href: '#app-experience' },
                { label: 'AI Track & Guard · Baselines', sub: 'Try the portrait App demo on this page', href: '#app-experience' },
                { label: 'Phase 2 Scenario Landing Blueprint', sub: 'Unified SEO & ad landing template', drawer: 'blueprint' },
              ],
            },
          ],
        },
        aicare: {
          title: 'HHOLOVE AI Care & App',
          desc: 'Clear separation between free hardware control and optional AI Care insights.',
          twoCols: true,
          cols: [
            {
              heading: 'Unified Service & Plans',
              items: [
                { label: 'AI Care Overview (/pages/ai-features)', sub: 'Phase 1 revamp: value story & tiers', drawer: 'page-ai-care' },
                { label: 'Free Core vs. Standard / Premium', sub: 'Pricing, cart switching & no auto-renewal', drawer: 'plans-matrix' },
              ],
            },
            {
              heading: 'App Pet Profile Experience',
              items: [
                { label: 'Try Portrait App Mockup', sub: 'Switch 2-Device / Single-Unit / Multi-Pet views', href: '#app-experience' },
                { label: 'App Experience Blueprint (/pages/app-features)', sub: 'Phase 1 revamp: pet-first architecture', drawer: 'page-app' },
              ],
            },
          ],
        },
        why: {
          title: 'Why HHOLOVE',
          desc: 'Pet-centered Asteria architecture, clinical vet perspective, and ISO/GDPR home privacy.',
          twoCols: true,
          cols: [
            {
              heading: 'Vision & Architecture',
              items: [
                { label: 'Asteria™ Loop & Privacy Center', sub: 'Hardware → Asteria → AI Care → App', drawer: 'asteria-privacy' },
                { label: 'Site Blueprint & Phase 1–3 Plan', sub: 'Unified IA & Shopify rollout roadmap', drawer: 'blueprint' },
              ],
            },
            {
              heading: 'Trust & Live Proof',
              items: [
                { label: 'Warm Night Privacy Shield', sub: 'On-device human blur, pet-only frames & ISO/GDPR', href: '#trust' },
                { label: 'Global Proof, Vets & Real Stories', sub: '40+ countries · 150,000+ families · Red Dot', href: '#trust' },
                { label: 'Live YUNO Reels & Cart Switch Proof', sub: 'Already shipped on US Live Theme', drawer: 'cart-flow' },
              ],
            },
          ],
        },
      },
    },
  };

  /* ==================== 右侧蓝图与对比抽屉内容 ==================== */
  function getDrawerContent(id, lang) {
    const isEn = lang === 'en';
    const stdPrice = PRICING_CONFIG.standardMonthly;
    const prePrice = PRICING_CONFIG.premiumMonthly;

    const drawers = {
      blueprint: {
        kicker: isEn ? 'UNIFIED ARCHITECTURE · PHASE 1–3' : '合体定稿说明 · 全站蓝图与排期',
        title: isEn ? 'Warm Tech AI Care Website Blueprint' : 'HHOLOVE Warm Tech 官网 AI 化蓝图与三阶段排期',
        html: isEn ? `
          <p class="drawer-lead">Aligned with HHOLOVE’s official Warm Tech visual system (<code>#FAF7F3</code> warm ivory, <code>#FF7600</code> vibrant orange, <code>#2DCCD3</code> tech cyan, Asteria blue, and <code>#18100C</code> warm espresso night) while uniting the 6-section conversion funnel and DonutAI Mid-Jan US pre-order pipeline.</p>
          <div>
            <div class="drawer-section-title">5 Confirmed Business & Brand Pillars</div>
            <ul class="drawer-list">
              <li><strong>1. Shop stays #1 in Global Nav (PETKIT-Style Showcase)</strong>Dual-tone stacked SVG logo + left collection list (DonutAI Pre-Order first) + 3 configurable product showcase cards on the right.</li>
              <li><strong>2. Three Core Care Scenarios (Litter / Feeding / Hydration AI)</strong>Each scenario showcases dedicated AI capabilities and official App trend charts—linking straight to the App demo and flexible hardware/DonutAI unlock paths.</li>
              <li><strong>3. DonutAI Mid-Jan US Pre-Order → Zero-Rewrite Stock Switch</strong>Promo strip, Shelf #1 default slot, 1/2/3-pack switcher, and reservation drawer all read from <code>DONUT_PREORDER_CONFIG</code>—flip one switch when Mid-Jan US inventory lands.</li>
              <li><strong>4. Centralized Pricing Config (Single Source of Truth)</strong>Free App Core vs. AI Care Standard (${stdPrice}/mo) &amp; Premium (${prePrice}/mo). ${PRICING_CONFIG.noteEn}</li>
              <li><strong>5. Official 2026 Trust &amp; Compliance Proof</strong>40+ Countries &amp; Regions, 150,000+ Pet Families, 1B+ Pet Moments, Red Dot, ISO27001 / ISO27018 / GDPR, plus on-device human blur &amp; pet-only corner frames.</li>
            </ul>
          </div>
          <div>
            <div class="drawer-section-title">Shopify Rollout Roadmap (Dec Pre-Order → Mid-Jan Launch)</div>
            <div class="drawer-table-wrap" tabindex="0" role="region" aria-label="Shopify rollout roadmap table">
              <table class="drawer-table">
                <thead><tr><th>Phase</th><th>URL / Scope</th><th>Core Deliverable</th></tr></thead>
                <tbody>
                  <tr><td><strong>Phase 1 (Dec)</strong><br>Pre-Order + Core</td><td><code>/</code>, <code>/products/donutai</code>, <code>/pages/ai-features</code>, <code>/pages/app-features</code>, Flagship PDPs</td><td>Launch Warm Tech nav, this 6-section homepage, DonutAI Mid-Jan US pre-order landing page (1/2/3-pack early-bird waitlist/pre-order), and AI Care bands on flagship PDPs.</td></tr>
                  <tr><td><strong>Phase 2 (Mid-Jan)</strong><br>In-Stock + SEO</td><td>DonutAI In-Stock Flip + 3 Scenario Pages + Compare + Trust</td><td>Switch DonutAI badges &amp; CTAs from Mid-Jan Pre-Order to US In-Stock; roll out Litter / Feeding / Hydration ad landing pages, 5-device compare matrix, and Asteria Privacy Center.</td></tr>
                  <tr><td><strong>Phase 3</strong><br>Conversion</td><td>Interactive Finder + Real Case Library</td><td>Add 3-step setup recommender and continuously sync regional pricing &amp; multi-month household records.</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        ` : `
          <p class="drawer-lead">本原型已全面对齐 HHOLOVE 官方 <strong>Warm Tech 视觉规范</strong>（暖奶白 <code>#FAF7F3</code> + 活力橙 <code>#FF7600</code> + 蒂芙尼青 <code>#2DCCD3</code> + Asteria 生态蓝 + 暖夜黑巧 <code>#18100C</code> + 双色堆叠 SVG Logo），并贯通 6 屏全站转化骨架与 <strong>DonutAI 1 月中旬美仓预购蓄水态</strong>。</p>
          <div>
            <div class="drawer-section-title">已内置落位的核心业务与品牌边界</div>
            <ul class="drawer-list">
              <li><strong>1. 官方双色标 + 选购第 1 顺位（PETKIT 风格大菜单）</strong>左侧 8 项清爽品类列表（DonutAI 1月预购置顶）+ 右侧 3 张可配置单品实景大卡，兼顾转化与美学。</li>
              <li><strong>2. 三大日常场景的 AI 能力（如厕 / 喂食 / 喂水）</strong>第 2 屏以「该场景对应的 AI 能力 + App 真实趋势图」为主角，直连第 3 屏 App 体验并清晰承接多设备与 DonutAI 解锁方式，避免硬卖单品。</li>
              <li><strong>3. DonutAI 1 月中旬美仓预购 → 零重构无缝切现货</strong>公告条、第 4 屏默认首屏卡（内置 1/2/3 只装切换）与预购锁权抽屉统一读取 <code>DONUT_PREORDER_CONFIG</code>，1 月中旬入仓切开关即转现货。</li>
              <li><strong>4. 定价集中配置对象（单一真源）</strong>所有位置统一读取 <code>PRICING_CONFIG</code>：Standard ${stdPrice}/月、Premium ${prePrice}/月。${PRICING_CONFIG.noteZh}</li>
              <li><strong>5. 官方 2026 四联背书 + ISO/GDPR + 端侧打码隐私视窗</strong>直观呈现 40+ 国家/150,000+ 家庭/1B+ 瞬间/Red Dot，暖夜黑巧隐私舱实景演示人像像素打码与仅宠物橙色四角框。</li>
            </ul>
          </div>
          <div>
            <div class="drawer-section-title">Shopify 上线路线（12 月预购蓄水 → 1 月中旬现货放量）</div>
            <div class="drawer-table-wrap" tabindex="0" role="region" aria-label="Shopify 上线路线排期表">
              <table class="drawer-table">
                <thead><tr><th>阶段</th><th>复用 / 新增路由</th><th>落地交付内容</th></tr></thead>
                <tbody>
                  <tr><td><strong>Phase 1（12 月）</strong><br>蓄水 + 主站升级</td><td><code>/</code>、<code>/products/donutai</code>、<code>/pages/ai-features</code>、<code>/pages/app-features</code>、主力 PDP</td><td>上线 Warm Tech 导航、本 6 屏首页与 DonutAI 独立预购蓄水页（承接 Meta/TikTok 投放与老客 EDM），主力商详页复用 YUNO 红人流与 Cart 6 档联购。</td></tr>
                  <tr><td><strong>Phase 2（1 月中旬）</strong><br>转现货 + SEO 投放</td><td>DonutAI 现货切换 + 3 场景专题页 + 设备对比 + 信任中心</td><td>美仓到货一键切现货态；按痛点上线如厕、喂食、喂水 3 个核心场景投放页、5 款设备对比表与独立 Asteria 隐私中心。</td></tr>
                  <tr><td><strong>Phase 3</strong><br>转化深化</td><td>选品引导器 + 真实案例库</td><td>上线 3 步“按家庭现状挑方案”问答器，并按美/欧/日各国家站同步最终价格真源与真实跨月数据。</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        `,
      },

      'plans-matrix': {
        kicker: isEn ? 'TRANSPARENT TIERS · NO REQUIRED SUBSCRIPTION' : '透明权益分层 · 不订阅也能完整用硬件',
        title: isEn ? 'Free App Core vs. AI Care Standard / Premium' : '免费 App 基础版 vs AI Care（Standard / Premium）权益对照',
        html: isEn ? `
          <p class="drawer-lead">Hardware control is free forever. Upgrade to AI Care anytime—either bundled with hardware at fixed-term checkout (no auto-renewal) or flexibly inside the HHOLOVE App.</p>
          <div class="drawer-table-wrap" tabindex="0" role="region" aria-label="AI Care plans comparison table">
            <table class="drawer-table">
              <thead><tr><th>Capability</th><th>App Core (Free)</th><th>AI Care Standard<br><small>From ${stdPrice}/mo</small></th><th>AI Care Premium<br><small>From ${prePrice}/mo</small></th></tr></thead>
              <tbody>
                <tr><td><strong>AI Feed / Auto-Clean / Live View</strong></td><td>✓ Included forever</td><td>✓ Included</td><td>✓ Included</td></tr>
                <tr><td><strong>Two-Way Audio &amp; Essential Logs</strong></td><td>✓ Included forever</td><td>✓ Included</td><td>✓ Included</td></tr>
                <tr><td><strong>AI Recognition · Multi-Pet ID</strong></td><td>—</td><td>✓ Included</td><td>✓ Priority &amp; Multi-Device</td></tr>
                <tr><td><strong>AI Track · 14 / 30-Day Baselines</strong></td><td>Basic daily log</td><td>✓ 14-day trends</td><td>✓ 30-day deep trends</td></tr>
                <tr><td><strong>AI Guard · Drift Alerts with Video</strong></td><td>—</td><td>✓ Core alerts</td><td>✓ Cross-device alerts</td></tr>
                <tr><td><strong>AI Moments &amp; Daily AI Diary</strong></td><td>Live view only</td><td>7-day clips + summary</td><td>30-day clips + full AI Diary</td></tr>
                <tr><td><strong>When Plan Ends</strong></td><td>Always active</td><td colspan="2">Reverts smoothly to Free App Core—zero hardware lock-in, no surprise auto-billing on fixed-term bundles.</td></tr>
              </tbody>
            </table>
          </div>
          <div class="drawer-callout"><strong>Pricing config note:</strong> ${PRICING_CONFIG.noteEn}</div>
        ` : `
          <p class="drawer-lead">硬件本身的所有物理功能随 App 基础版永久免费；AI Care 为可选持续照护服务，支持随设备固定期限联购（到期不自动扣费），也可在 App 内随时按需开启。</p>
          <div class="drawer-table-wrap" tabindex="0" role="region" aria-label="AI Care 权益对比表">
            <table class="drawer-table">
              <thead><tr><th>能力维度</th><th>App 基础版<br><small>随设备永久免费</small></th><th>AI Care Standard<br><small>${stdPrice}/月起</small></th><th>AI Care Premium<br><small>${prePrice}/月起</small></th></tr></thead>
              <tbody>
                <tr><td><strong>AI Feed 定时喂养 / 自动铲屎 / 远程控制</strong></td><td>✓ 永久免费</td><td>✓ 包含</td><td>✓ 包含</td></tr>
                <tr><td><strong>高清实时看宠与双向语音</strong></td><td>✓ 永久免费</td><td>✓ 包含</td><td>✓ 包含</td></tr>
                <tr><td><strong>AI Recognition 多宠个体识别归档</strong></td><td>—</td><td>✓ 支持</td><td>✓ 跨设备全量归档</td></tr>
                <tr><td><strong>AI Track 吃喝/饮水/如厕习惯基线</strong></td><td>当日基础记录</td><td>✓ 14 天个人基线</td><td>✓ 30 天长周期深度基线</td></tr>
                <tr><td><strong>AI Guard 偏离基线视频提醒</strong></td><td>—</td><td>✓ 核心异常提醒</td><td>✓ 跨设备联合洞察提醒</td></tr>
                <tr><td><strong>AI Moments 回看与 AI Diary 日记</strong></td><td>仅实时查看</td><td>7 天事件回看与摘要</td><td>30 天云端回看 + 完整 AI 日记</td></tr>
                <tr><td><strong>服务到期或取消后</strong></td><td>持续可用</td><td colspan="2">自动平滑回落至免费 App 基础版，不锁硬件、固定期限联购不自动扣费。</td></tr>
              </tbody>
            </table>
          </div>
          <div class="drawer-callout"><strong>价格配置真源说明：</strong>${PRICING_CONFIG.noteZh}</div>
        `,
      },

      'compare-devices': (() => {
        const donutUi = getDonutUi(lang);
        return {
          kicker: isEn ? 'DEVICE COMPARISON MATRIX' : '主力设备与新品横向对比',
          title: isEn ? 'Compare HHOLOVE Devices & DonutAI Camera by AI Care' : '按 AI Care 能力横向对比主力设备与 DonutAI Camera',
          html: isEn ? `
            <p class="drawer-lead">Match hardware to your home setup and care goals. Drinking tracking is powered by vision devices (YUNO / O Sitter / DonutAI Camera) when a water bowl or fountain is placed in camera view.</p>
            <div class="drawer-table-wrap" tabindex="0" role="region" aria-label="Device comparison matrix">
              <table class="drawer-table">
                <thead><tr><th>Device</th><th>Setup Style</th><th>Daily Care &amp; Sensing</th><th>AI Care Scenarios Unlocked</th></tr></thead>
                <tbody>
                  <tr><td><strong>${escapeHtml(donutUi.compareName)}</strong></td><td>Keep Existing Gear</td><td>Mount or stand 35–70cm from existing bowls, fountain, or litter box</td><td>Low-friction entry to Litter, Feeding &amp; Hydration (1/2/3-pack options)</td></tr>
                  <tr><td><strong>YUNO AI Health Pet Feeder</strong></td><td>All-in-One Feeder</td><td>Scheduled portions + Asteria vision (meals, drinks, activity) + two-way voice</td><td>Feeding, Hydration (vision-tracked), Multi-Pet ID &amp; AI Diary</td></tr>
                  <tr><td><strong>HHOLOVE O Sitter</strong></td><td>360° Companion</td><td>Auto feeding + 360° 2K wide-angle view + interactive check-ins</td><td>Feeding, Hydration (vision-tracked) &amp; AI Diary clips</td></tr>
                  <tr><td><strong>Sense / L1 / Litter Box Pro</strong></td><td>Auto-Clean Litter</td><td>Auto self-cleaning + infrared &amp; precision weight sensors</td><td>Litter &amp; Weight curves, Multi-Pet weighing, Visit duration drift alerts</td></tr>
                  <tr><td><strong>HHOLOVE Water Fountain</strong></td><td>Circulating Water</td><td>Quiet circulating filtration (drinking logs captured via vision devices)</td><td>Hydration execution; pairs with DonutAI / YUNO / O Sitter for Drinking Trends</td></tr>
                </tbody>
              </table>
            </div>
          ` : `
            <p class="drawer-lead">帮宠物主一眼分清“是否需要更换现有用品、感知方式以及解锁的 AI Care 场景”。</p>
            <div class="drawer-table-wrap" tabindex="0" role="region" aria-label="设备能力对比表">
              <table class="drawer-table">
                <thead><tr><th>设备</th><th>适配方式</th><th>日常照护与感知方式</th><th>解锁的 AI Care 体验</th></tr></thead>
                <tbody>
                  <tr><td><strong>${escapeHtml(donutUi.compareName)}</strong></td><td>免换旧碗/旧盆</td><td>无需更换现有食盆、水碗或猫砂盆，35–70cm 磁吸/立放看护</td><td>零门槛开启如厕、喂食、喂水观察与每日 AI 日记（支持 1/2/3 只装）</td></tr>
                  <tr><td><strong>YUNO AI Health Pet Feeder</strong></td><td>一体式智能喂食</td><td>定时定量喂养 + Asteria 视觉感知吃喝/活动 + 双向语音</td><td>喂食、喂水（视觉识别）、多宠个体识别与 AI 日记</td></tr>
                  <tr><td><strong>HHOLOVE O Sitter</strong></td><td>360° 广角陪伴</td><td>自动喂食 + 360° 2K 广角看护 + 远程互动</td><td>喂食、喂水（视觉识别）与日常高光回看</td></tr>
                  <tr><td><strong>Sense / L1 / Litter Box Pro</strong></td><td>自动净味砂盆</td><td>自动铲屎净味 + 红外与精准称重传感</td><td>如厕与体重趋势、多宠体重区分、异常时长提醒</td></tr>
                  <tr><td><strong>HHOLOVE 循环活水饮水机</strong></td><td>静音循环供水</td><td>静音循环过滤活水（饮水记录由视觉设备判断）</td><td>喂水核心执行；推荐搭配 DonutAI / YUNO 自动归档饮水趋势</td></tr>
                </tbody>
              </table>
            </div>
          `,
        };
      })(),

      'pdp-donut': (() => {
        const donutUi = getDonutUi(lang);
        const packsMap = DONUT_PREORDER_CONFIG.packs[lang];
        const activePack = packsMap[state.donutPack] || packsMap['2'];
        const packCardsHtml = ['1', '2', '3'].map((k) => {
          const p = packsMap[k];
          const isActive = state.donutPack === k;
          return `
            <button type="button" class="donut-pack-card ${isActive ? 'is-active' : ''}"
                    data-drawer-donut-pack="${k}" aria-pressed="${isActive}">
              <div class="donut-pack-top">
                <strong>${p.label}</strong>
                <span class="donut-pack-tag">${p.tag}</span>
              </div>
              <small>${p.sceneSummary}</small>
              <span class="donut-pack-perk">${escapeHtml(donutUi.packPerk(p))}</span>
            </button>
          `;
        }).join('');

        let statusHtml = '';
        if (state.donutPreorderState) {
          if (state.donutPreorderState.type === 'err') {
            statusHtml = `<p class="donut-form-status is-error" id="donut-preorder-status" role="status" aria-live="polite">${
              isEn ? 'Please enter a valid email address to continue.' : '请输入有效的常用电子邮箱。'
            }</p>`;
          } else {
            const bookedPack = packsMap[state.donutPreorderState.pack] || activePack;
            const safeEmail = escapeHtml(state.donutPreorderState.email);
            const ownerNote = state.donutPreorderState.isOwner
              ? (isEn ? ' Owner add-on perk tag attached.' : ' 已标记老客补盲区专属礼遇。')
              : '';
            statusHtml = `<p class="donut-form-status" id="donut-preorder-status" role="status" aria-live="polite">${
              donutUi.isPreorder
                ? (isEn
                  ? `Reserved (${safeEmail}) for DonutAI ${bookedPack.label} — priority dispatch notice (${escapeHtml(donutUi.shipWindow)}) & early-bird offer locked.${ownerNote}`
                  : `早鸟预购已锁定（${safeEmail} · DonutAI ${bookedPack.label}）— 将按「${escapeHtml(donutUi.shipWindow)}」优先通知并保留早鸟立减资格。${ownerNote}`)
                : (isEn
                  ? `Confirmed (${safeEmail}) for DonutAI ${bookedPack.label} — in-stock pack link & offer ready (${escapeHtml(donutUi.shipWindow)}).${ownerNote}`
                  : `已登记（${safeEmail} · DonutAI ${bookedPack.label}）— 美仓现货套装优惠已就绪（${escapeHtml(donutUi.shipWindow)}）。${ownerNote}`)
            }</p>`;
          }
        } else {
          statusHtml = `<p class="donut-form-status" id="donut-preorder-status" role="status" aria-live="polite" hidden></p>`;
        }

        return {
          kicker: donutUi.drawerKicker,
          title: isEn ? 'DonutAI Camera — Unlock AI Care Without Swapping Gear' : 'DonutAI Camera — 不换现有设备开启 AI Care',
          html: `
            <div class="donut-preorder-hero">
              <div class="donut-preorder-media">
                <img src="./assets/donutai.png" alt="HHOLOVE DonutAI Camera" loading="eager">
                <span class="donut-preorder-wire">DonutAI Camera</span>
              </div>
              <div class="donut-preorder-meta">
                <span class="donut-ship-pill">${escapeHtml(donutUi.shipWindow)}</span>
                <p>${isEn
                  ? 'Place magnetically or free-standing 35–70cm from existing bowls, fountains, or litter boxes. Already own YUNO or a Smart Litter Box? Add one DonutAI to cover blind spots in the same pet profile.'
                  : '35–70cm 磁吸或立放免打孔，无需换掉家里原有食盆、水碗或猫砂盆；老客已有 YUNO 或智能猫砂盆时，补一颗即可自动汇入同一只宠物档案。'}</p>
              </div>
            </div>

            <div>
              <div class="drawer-section-title">${isEn ? '1. Pick Your Target Setup (1 / 2 / 3-Pack)' : '1. 选择意向套装（与首页第 4 屏实时同步）'}</div>
              <div class="donut-pack-grid" role="group" aria-label="${isEn ? 'DonutAI pack options' : 'DonutAI 套装规格选择'}">
                ${packCardsHtml}
              </div>
            </div>

            <form class="donut-preorder-form" id="donut-preorder-form" novalidate>
              <div class="drawer-section-title" style="margin:0;">${donutUi.isPreorder
                ? (isEn
                  ? `2. Lock Early-Bird Access (${activePack.label} Selected)`
                  : `2. 锁定早鸟预购权益（当前已选：${activePack.label} · ${activePack.tag}）`)
                : (isEn
                  ? `2. Get Instant Pack Offer (${activePack.label} Selected)`
                  : `2. 获取现货套装优惠（当前已选：${activePack.label} · ${activePack.tag}）`)}</div>
              <div class="donut-form-row">
                <label class="sr-only" for="donut-preorder-email">${isEn ? 'Email address' : '电子邮箱'}</label>
                <input type="email" id="donut-preorder-email" name="email" autocomplete="email" maxlength="254"
                       value="${escapeHtml(state.donutPreorderDraftEmail)}"
                       placeholder="${escapeHtml(donutUi.drawerPlaceholder)}" required>
                <button type="submit" class="btn btn-brand">${escapeHtml(donutUi.drawerSubmitBtn)}</button>
              </div>
              <label class="donut-owner-check">
                <input type="checkbox" id="donut-owner-checkbox" ${state.donutPreorderOwner ? 'checked' : ''}>
                <span>${isEn
                  ? 'I already own an HHOLOVE YUNO / Smart Litter Box (unlock existing-owner add-on coupon)'
                  : '我已是 HHOLOVE YUNO / 智能猫砂盆老客（同步领取老客补盲区专属礼遇）'}</span>
              </label>
              ${statusHtml}
              <p class="donut-form-note">${escapeHtml(donutUi.drawerFormNote)}</p>
            </form>

            <div>
              <div class="drawer-section-title">${isEn ? 'Why Choose DonutAI Camera' : '三大核心看点（直接承接广告与老客复购）'}</div>
              <ul class="drawer-list">
                <li><strong>${isEn ? '35–70cm Magnetic or Free-Standing Mount' : '35–70cm 磁吸 / 立放免打孔'}</strong>${isEn ? 'Installs beside litter boxes, food bowls, or water fountains in seconds without changing your home layout.' : '几秒即可固定在砂盆、食盆或饮水机旁，不改家装、不打扰宠物原有习惯。'}</li>
                <li><strong>${isEn ? 'Save $300+ vs. Full Hardware Replacement' : '不换旧设备省 $300+'}</strong>${isEn ? 'Keep the bowls and litter box your pet already likes while unlocking Asteria multi-pet ID, 14-day baselines, and AI Diaries.' : '继续用家里顺手的旧碗旧盆，低门槛开启 Asteria 个体识别、14 天基线与 AI 日记。'}</li>
                <li><strong>${isEn ? 'Seamless Multi-Device Profile Sync' : '老客补盲区自动合并档案'}</strong>${isEn ? 'Pairs directly with YUNO, O Sitter, and Smart Litter Boxes so hydration or secondary bowls merge into one timeline.' : '已有 YUNO 或智能猫砂盆的家庭补一颗放在饮水机旁，饮水曲线自动并入同一宠物时间线。'}</li>
              </ul>
            </div>

            <div class="drawer-foot-cta">
              <button type="button" class="btn btn-outline" data-drawer="compare-devices">${isEn ? 'Compare All Devices' : '横向对比全部硬件'}</button>
              <button type="button" class="btn btn-outline" data-drawer="plans-matrix">${isEn ? 'Compare AI Care Plans' : '查看 AI Care 权益矩阵'}</button>
            </div>
          `,
        };
      })(),

      'asteria-privacy': {
        kicker: isEn ? 'TRUST CENTER & TECHNOLOGY' : '技术原理与隐私信任中心蓝图',
        title: isEn ? 'Asteria™ Architecture & ISO / GDPR Family Privacy' : 'Asteria™ 个体识别架构与 ISO / GDPR 家庭四重隐私',
        html: isEn ? `
          <p class="drawer-lead">Built on 1M+ pet moments and verified against ISO27001, ISO27018, and GDPR standards to answer two core questions: “Can it genuinely tell my pets apart?” and “Is my family private?”</p>
          <ul class="drawer-list">
            <li><strong>Four-Layer Division of Labor</strong>Hardware captures &amp; executes → Asteria identifies individual pets &amp; behaviors → AI Care builds 14/30-day baselines &amp; alerts → App presents pet-first profiles.</li>
            <li><strong>1. Pet-Only Vision Modeling</strong>Asteria frames only pets (orange / cyan / violet CV boxes)—never building identity profiles of people.</li>
            <li><strong>2. On-Device Human Pixel Blur</strong>When family members walk through the camera view, human silhouettes are pixelated automatically at the edge.</li>
            <li><strong>3. Physical Privacy Shield</strong>One tap rotates the camera lens down inside the device body for visible physical closure.</li>
            <li><strong>4. Scheduled Home Sleep &amp; Compliance</strong>Auto-monitors while you are away and sleeps on schedule when you return home; aligned with ISO27001, ISO27018, and GDPR data controls.</li>
          </ul>
        ` : `
          <p class="drawer-lead">依托 1M+ 爱宠瞬间训练与 ISO27001 / ISO27018 / GDPR 合规体系，正面回应带摄像头智能宠物设备的两大核心疑虑：“真能认清我家每只宠物吗？”与“家人隐私安全吗？”。</p>
          <ul class="drawer-list">
            <li><strong>四层系统清晰分工</strong>智能硬件负责端侧感知与执行 → Asteria 引擎负责多宠个体与行为识别 → AI Care 负责 14/30 天基线分析与提醒 → App 以每只宠物为入口呈现并联动操作。</li>
            <li><strong>隐私保障 ①：只识宠，不识人</strong>视觉模型仅对宠物套识别框与建档，绝不对家人建立任何身份画像。</li>
            <li><strong>隐私保障 ②：人像实时像素打码</strong>家人经过镜头视野时，端侧自动用马赛克模糊遮罩人体区域。</li>
            <li><strong>隐私保障 ③：物理遮蔽镜头</strong>支持一键将镜头向下旋转收入机身内部，肉眼可见完全物理闭合。</li>
            <li><strong>隐私保障 ④：在家定时休眠与国际认证</strong>离家自动看护、回家按计划休眠，全链路符合 ISO27001 / ISO27018 / GDPR 规范。</li>
          </ul>
        `,
      },

      'cart-flow': {
        kicker: isEn ? 'SHIPPED LIVE REFERENCE · US YUNO PDP' : '已上线实战参考 · 美区 YUNO 商详页',
        title: isEn ? 'Live Creator Reels + Cart AI Care 6-Tier Switch' : 'YUNO 实时红人 Reels 流 + 购物车 AI Care 6 档换购',
        html: isEn ? `
          <p class="drawer-lead">Already shipped to US Live Theme (<code>172015845653</code>) and ready to serve as the proven conversion playbook across future AI hardware PDPs:</p>
          <ul class="drawer-list">
            <li><strong>Screen-2 Creator Reels Filter</strong>33 real US creator Reels filtered by top pre-purchase objections: Multi-Pet ID, Away &amp; Work, App &amp; No-Sub, and Night 24/7 Care.</li>
            <li><strong>Zero Attribution Leakage</strong>Organic visitors never see private influencer codes; creator-link arrivals get an auto-pinned top welcome bar and instant code copy.</li>
            <li><strong>One-Tap Hardware + AI Care Bundle &amp; Cart Switch</strong>Direct checkout adds YUNO + AI Care Standard 3M by default, while Cart Drawer supports live switching across all 6 AI Care tiers or removing AI Care freely.</li>
          </ul>
        ` : `
          <p class="drawer-lead">该转化机制已于 2026-11-24 完成开发验收并正式上线美区 Live Theme（<code>172015845653</code>），可直接复用于 Phase 1 升级的其余主力 AI 硬件 PDP：</p>
          <ul class="drawer-list">
            <li><strong>第 2 屏红人 Reels 场景痛点筛选流</strong>收录 33 位美区真实红人实拍与原账号头像，按评论区四大高频疑虑（多宠识别 / 上班外出 / App 免订阅答疑 / 夜视看护）一键筛选消疑。</li>
            <li><strong>红人归因零落差 + 防串单</strong>自然流量 0 泄露私域折扣码；红人链接进站自动在顶部挂载欢迎条、白底橙框专属码胶囊并置顶对应达人。</li>
            <li><strong>直购联购 + 购物车 6 档自由切换</strong>播放弹窗直购默认加购 YUNO 主机 + AI Care Standard 3M；Cart Drawer 内支持 6 档 AI Care 套餐实时切换或一键移除重加。</li>
          </ul>
        `,
      },

      'page-ai-care': {
        kicker: isEn ? 'PHASE 1 ROUTE · /pages/ai-features' : 'Phase 1 复用路由 · /pages/ai-features',
        title: isEn ? 'AI Care Overview & Plans Page Blueprint' : 'AI Care 服务总览与权益页蓝图',
        html: isEn ? `
          <p class="drawer-lead">Replaces legacy scattered feature tiles with a cohesive Warm Tech service story built around HHOLOVE’s 6 AI capabilities:</p>
          <ul class="drawer-list">
            <li><strong>1. Service Promise</strong>Why continuous understanding beats isolated snapshots.</li>
            <li><strong>2. Six Official AI Capabilities</strong>AI Recognition, AI Track, AI Guard, AI Moments, AI Diary, and AI Feed unified under 3 core scenarios (Litter, Feeding &amp; Hydration).</li>
            <li><strong>3. Longitudinal Proof</strong>One pet’s progression from Day 1 event → Day 14 baseline → Early drift alert.</li>
            <li><strong>4. Free Core vs. Standard (${stdPrice}) / Premium (${prePrice})</strong>Clear billing, multi-pet coverage, expiry rules &amp; legacy-user transition.</li>
            <li><strong>5. Supported Hardware &amp; DonutAI Add-On</strong>Direct bridges to YUNO, Litter Box lineup, Bundles, and DonutAI Camera.</li>
          </ul>
        ` : `
          <p class="drawer-lead">直接复用现站 <code>/pages/ai-features</code>，砍掉零散功能词堆砌，用官方六大 AI 能力串联清晰服务价值：</p>
          <ul class="drawer-list">
            <li><strong>1. 服务主张</strong>从单次事件到持续理解每只宠物的长期照护价值。</li>
            <li><strong>2. 六大官方 AI 能力落地三大核心场景</strong>AI Recognition / AI Track / AI Guard / AI Moments / AI Diary / AI Feed 贯穿如厕、喂食与喂水日常。</li>
            <li><strong>3. 时间积累实证</strong>用同一只宠物的连续档案展示“第 1 天看日常 → 第 14 天懂基线 → 早发现变化”。</li>
            <li><strong>4. 免费 App vs Standard（${stdPrice}）/ Premium（${prePrice}）权益表</strong>明确适用设备、多宠支持、固定期限计费与到期回落规则。</li>
            <li><strong>5. 适配硬件与 DonutAI 轻装入口</strong>直连 YUNO、智能猫砂盆、家庭套装及 DonutAI Camera。</li>
          </ul>
        `,
      },

      'scene-toileting': {
        kicker: isEn ? 'SCENARIO AI CAPABILITY · LITTER' : '场景 AI 能力 · 如厕',
        title: isEn ? 'Litter AI — Visits, Duration & Weight Baselines' : '如厕场景 AI 能力 — 频次、时长与体重基线',
        html: isEn ? `
          <p class="drawer-lead">Instead of tying this scenario to a single machine, HHOLOVE AI turns every daily litter visit into structured individual health signals you can actually act on.</p>
          <div>
            <div class="drawer-section-title">3 Core AI Capabilities in This Scenario</div>
            <ul class="drawer-list">
              <li><strong>AI Track · Visit Frequency &amp; Stay Duration</strong>Logs every visit count and dwell time automatically so gradual urinary or digestive changes show up as a clear curve.</li>
              <li><strong>AI Recognition · Individual Pet Weight &amp; ID</strong>Separates multi-pet visits cleanly into each pet’s own profile—combining vision ID or weight signatures without collars.</li>
              <li><strong>AI Guard · Early Drift Alerts</strong>Compares full days against each pet’s 14-day personal baseline and flags prolonged stays or frequency spikes early.</li>
            </ul>
          </div>
          <div class="drawer-callout"><strong>Flexible ways to unlock Litter AI:</strong> Enable natively with HHOLOVE Smart Litter Boxes (Sense Open-Top / Open-Top L1 / Litter Box Pro), or keep your existing litter box and mount DonutAI Camera 35–70cm away.</div>
          <div class="drawer-foot-cta">
            <button type="button" class="btn btn-brand" data-drawer="pdp-donut">${escapeHtml(getDonutUi('en').shelfCta)} (DonutAI)</button>
            <button type="button" class="btn btn-outline" data-drawer-jump-devices>Explore Compatible Devices</button>
            <button type="button" class="btn btn-outline" data-drawer="plans-matrix">Compare AI Care Plans</button>
          </div>
        ` : `
          <p class="drawer-lead">本场景展示的是 HHOLOVE 在「如厕」日常里的核心 AI 能力——把肉眼难以持续察觉的频次、停留时长与体重变化，沉淀为每只宠物自己的长期健康基线。</p>
          <div>
            <div class="drawer-section-title">如厕场景解锁的 3 项核心 AI 能力</div>
            <ul class="drawer-list">
              <li><strong>AI Track · 如厕频次与停留时长趋势</strong>持续记录每天进出次数与单次停留秒数，把隐匿变化拉成可回溯的连续曲线。</li>
              <li><strong>AI Recognition · 多宠个体识别与体重归档</strong>结合视觉特征或精准称重自动区分同屋每只宠物，无需佩戴项圈，各自记入独立档案。</li>
              <li><strong>AI Guard · 偏离 14 天基线早期预警</strong>只与它自己过去 14 天的正常规律对比，出现停留变久、频次骤增或体重下滑时及时提醒。</li>
            </ul>
          </div>
          <div class="drawer-callout"><strong>多种方式开启该场景 AI 能力：</strong>既可通过智能猫砂盆系列（Sense Open-Top / Open-Top L1 / Litter Box Pro）原生开启并同步称重，也可保留现有猫砂盆、在 35–70cm 处加装 DonutAI Camera 开启视觉监测。</div>
          <div class="drawer-foot-cta">
            <button type="button" class="btn btn-brand" data-drawer="pdp-donut">${escapeHtml(getDonutUi('zh').shelfCta)}（DonutAI）</button>
            <button type="button" class="btn btn-outline" data-drawer-jump-devices>查看全部支持设备</button>
            <button type="button" class="btn btn-outline" data-drawer="plans-matrix">查看 AI Care 权益</button>
          </div>
        `,
      },

      'scene-feeding': {
        kicker: isEn ? 'SCENARIO AI CAPABILITY · FEEDING' : '场景 AI 能力 · 喂食',
        title: isEn ? 'Feeding AI — Who Ate, How Often & Appetite Shifts' : '喂食场景 AI 能力 — 个体识别、节律与食欲预警',
        html: isEn ? `
          <p class="drawer-lead">An empty bowl never tells you who actually ate. HHOLOVE Feeding AI identifies each pet at the bowl and catches quiet appetite dips days earlier.</p>
          <div>
            <div class="drawer-section-title">3 Core AI Capabilities in This Scenario</div>
            <ul class="drawer-list">
              <li><strong>AI Recognition · Collar-Free Multi-Pet Meal ID</strong>Distinguishes each pet by coat and posture—even when two pets share the same frame or bowl.</li>
              <li><strong>AI Track &amp; AI Moments · Meal Rhythm &amp; Sniff-and-Leave Clips</strong>Records meal count, pace, and sniff-without-eating skips with short video clips saved directly to each pet’s timeline.</li>
              <li><strong>AI Guard · Multi-Day Appetite Drift Alerts</strong>Flags when one pet eats noticeably less than their 14-day personal normal, preventing hungry siblings from masking picky eating.</li>
            </ul>
          </div>
          <div class="drawer-callout"><strong>Flexible ways to unlock Feeding AI:</strong> Start with YUNO or O Sitter for integrated scheduled feeding + vision AI, or keep your current food bowls and add DonutAI Camera 35–70cm away.</div>
          <div class="drawer-foot-cta">
            <button type="button" class="btn btn-brand" data-drawer="pdp-donut">${escapeHtml(getDonutUi('en').shelfCta)} (DonutAI)</button>
            <button type="button" class="btn btn-outline" data-drawer-jump-devices>Explore Compatible Devices</button>
            <button type="button" class="btn btn-outline" data-drawer="plans-matrix">Compare AI Care Plans</button>
          </div>
        ` : `
          <p class="drawer-lead">碗空了不代表每只都吃够了。喂食场景的核心 AI 能力是认清「到底是谁吃了、吃了几次、有没有闻粮不吃」，把挑食与食欲走低提前几天浮出水面。</p>
          <div>
            <div class="drawer-section-title">喂食场景解锁的 3 项核心 AI 能力</div>
            <ul class="drawer-list">
              <li><strong>AI Recognition · 无项圈多宠进食识别</strong>通过毛色与体态特征实时区分同屋每只宠物，两只同框也能各自准确归档。</li>
              <li><strong>AI Track &amp; AI Moments · 进食节律与闻粮未食留证</strong>自动记录每日进食次数与用餐片段，靠近闻嗅却未进食也会独立标记，免去翻查监控。</li>
              <li><strong>AI Guard · 连续食欲下滑预警</strong>对照每只宠物自己的 14 天进食基线，绝不因同伴吃得多而掩盖某一只悄悄少吃的异常。</li>
            </ul>
          </div>
          <div class="drawer-callout"><strong>多种方式开启该场景 AI 能力：</strong>既可选 YUNO / O Sitter 一步实现定时喂养 + 视觉 AI 识别，也可保留家里原有食盆，加装一颗 DonutAI Camera 直接开启。</div>
          <div class="drawer-foot-cta">
            <button type="button" class="btn btn-brand" data-drawer="pdp-donut">${escapeHtml(getDonutUi('zh').shelfCta)}（DonutAI）</button>
            <button type="button" class="btn btn-outline" data-drawer-jump-devices>查看全部支持设备</button>
            <button type="button" class="btn btn-outline" data-drawer="plans-matrix">查看 AI Care 权益</button>
          </div>
        `,
      },

      'scene-drinking': {
        kicker: isEn ? 'SCENARIO AI CAPABILITY · HYDRATION' : '场景 AI 能力 · 喂水',
        title: isEn ? 'Hydration AI — Vision Drinking Detection & Early Drop Alerts' : '喂水场景 AI 能力 — 视觉饮水追踪与少饮预警',
        html: isEn ? `
          <p class="drawer-lead">Hydration drops are one of the earliest—and hardest to spot—daily changes. HHOLOVE Hydration AI tracks per-pet drinking purely through vision, without requiring a smart sensor bowl.</p>
          <div>
            <div class="drawer-section-title">3 Core AI Capabilities in This Scenario</div>
            <ul class="drawer-list">
              <li><strong>AI Recognition · Per-Pet Vision Drinking Detection</strong>Recognizes when each pet drinks from any water bowl or fountain inside camera view and files it to their own profile.</li>
              <li><strong>AI Track · 14-Day Personal Hydration Baseline</strong>Plots full-day drinking curves against each pet’s own 14-day average rather than noisy partial-day snapshots.</li>
              <li><strong>AI Guard · Multi-Day Low-Drinking Alerts</strong>Sends actionable alerts with short drinking clips whenever hydration drops consistently over multiple days—combining seamlessly with litter &amp; meal context.</li>
            </ul>
          </div>
          <div class="drawer-callout"><strong>Flexible ways to unlock Hydration AI:</strong> Place your existing water bowl or HHOLOVE Water Fountain in view of DonutAI Camera, YUNO, or O Sitter—zero proprietary water-level sensor required.</div>
          <div class="drawer-foot-cta">
            <button type="button" class="btn btn-brand" data-drawer="pdp-donut">${escapeHtml(getDonutUi('en').shelfCta)} (DonutAI)</button>
            <button type="button" class="btn btn-outline" data-drawer-jump-devices>Explore Compatible Devices</button>
            <button type="button" class="btn btn-outline" data-drawer="plans-matrix">Compare AI Care Plans</button>
          </div>
        ` : `
          <p class="drawer-lead">喝水变少往往是最早出现、却最难靠肉眼察觉的变化。喂水场景的核心 AI 能力是通过视觉行为识别自动记录每只宠物的饮水频次，无需依赖特定传感器水碗。</p>
          <div>
            <div class="drawer-section-title">喂水场景解锁的 3 项核心 AI 能力</div>
            <ul class="drawer-list">
              <li><strong>AI Recognition · 视觉饮水个体识别</strong>水碗或饮水机置于镜头视野内，AI 自动判断是哪只宠物在饮水并归属至对应个人档案。</li>
              <li><strong>AI Track · 14 天个体饮水基线</strong>以完整自然日对比过去 14 天个人均值，绘制清晰饮水趋势线，避免半天统计误报。</li>
              <li><strong>AI Guard · 连续少饮视频预警</strong>连续多日饮水低于基线时主动推送提醒与对应片段，并可与如厕、进食记录交叉佐证。</li>
            </ul>
          </div>
          <div class="drawer-callout"><strong>多种方式开启该场景 AI 能力：</strong>将家里现有水碗或 HHOLOVE 循环活水饮水机摆放在 DonutAI Camera、YUNO 或 O Sitter 视野内即可自动开启视觉饮水监测。</div>
          <div class="drawer-foot-cta">
            <button type="button" class="btn btn-brand" data-drawer="pdp-donut">${escapeHtml(getDonutUi('zh').shelfCta)}（DonutAI）</button>
            <button type="button" class="btn btn-outline" data-drawer-jump-devices>查看全部支持设备</button>
            <button type="button" class="btn btn-outline" data-drawer="plans-matrix">查看 AI Care 权益</button>
          </div>
        `,
      },

      'page-app': {
        kicker: isEn ? 'PHASE 1 ROUTE · /pages/app-features' : 'Phase 1 复用路由 · /pages/app-features',
        title: isEn ? 'HHOLOVE App Experience Page Blueprint' : 'HHOLOVE App 全景档案体验页蓝图',
        html: isEn ? `
          <p class="drawer-lead">Aligned with the real HHOLOVE App UI (#F5F9F4 mint-ivory canvas, 3-color multi-pet CV badges, behavior-first cards, and clear alert semantics):</p>
          <ul class="drawer-list">
            <li><strong>1. Multi-Pet CV Avatar Bar</strong>Switch pets with official #FF7600 / #2DCCD3 / #5B6BFF individual color cues.</li>
            <li><strong>2. Behavior-First Today Timeline</strong>Unified feed across bowls, water, litter &amp; daily moments with green/orange/red status dots.</li>
            <li><strong>3. 14/30-Day Personal Baselines</strong>Same-window curves with #2DCCD3 personal baseline line and #FF2200 anomaly callouts.</li>
            <li><strong>4. AI Guard Alerts &amp; Device Control</strong>Jump straight from a drift alert to portion control, manual clean, or vet curve export.</li>
            <li><strong>5. Daily AI Diary &amp; App Download</strong>Nightly highlight reel + iOS / Android download links.</li>
          </ul>
        ` : `
          <p class="drawer-lead">直接复用现站 <code>/pages/app-features</code>，严格对齐官方真实 App UI（<code>#F5F9F4</code> 薄荷雾白底、多宠 CV 三色系与红/橙/绿分级语义）：</p>
          <ul class="drawer-list">
            <li><strong>1. 多宠三色头像入口</strong>顶部用 #FF7600 / #2DCCD3 / #5B6BFF 三色区分同屋每只宠物，多设备记录自动归档。</li>
            <li><strong>2. 行为场景化今日时间线</strong>按进食、饮水、如厕称重与互动串联，并配红/橙/绿状态圆点。</li>
            <li><strong>3. 14/30 天个人基线</strong>用 #2DCCD3 虚线标出个人均值，偏离异常点以 #FF2200 清晰警示。</li>
            <li><strong>4. AI Guard 预警与一键照护</strong>从异常提醒直达喂食调整、启动清洁或趋势导出给兽医。</li>
            <li><strong>5. 每日 AI Diary 与 App 下载</strong>晚间自动剪辑高光合集，附 iOS / Android 下载引导。</li>
          </ul>
        `,
      },
    };

    /* 通用 PDP / 耗材 / 故事蓝图动态兜底 */
    if (!drawers[id]) {
      const map = {
        'pdp-yuno': isEn
          ? ['PHASE 1 FLAGSHIP PDP · /products/yuno', 'YUNO AI Health Pet Feeder PDP Blueprint', 'Screen 1 keeps high-converting Buy Box + AI Care selector; Screen 2 keeps live US Creator Reels filter; Screen 3 opens with “What YUNO helps you understand in App” before specs, dimensions & reviews.']
          : ['Phase 1 主力商详页 · /products/yuno', 'YUNO AI Health Pet Feeder 商详页承接蓝图', '首屏保留高转化 Buy Box 与 AI Care 套餐选择；第 2 屏保留已上线美区 33 位红人实时 Reels 筛选流；详情前半屏先讲“帮你读懂爱宠什么日常 + App 看到什么”，再展开结构参数与售后。'],
        'pdp-litter': isEn
          ? ['PHASE 1 FLAGSHIP PDP', 'Smart Litter Box Lineup PDP Blueprint', 'Clearly highlights model differences (Sense Open-Top vs. Open-Top L1 vs. Litter Box Pro), multi-pet weight & duration trends, and cross-device sync with YUNO & DonutAI.']
          : ['Phase 1 主力商详页', '智能猫砂盆系列商详页承接蓝图', '详情前半屏清晰区分 Sense Open-Top / Open-Top L1 / Litter Box Pro 形态差异，并重点讲清如厕时长、多宠体重曲线及与 YUNO / DonutAI 跨设备合并档案价值。'],
        'pdp-ositter': isEn
          ? ['PHASE 1 PDP', 'HHOLOVE O Sitter PDP Blueprint', 'Highlights 360° 2K wide-angle view, scheduled feeding, solo-time highlight clips, free core App control, and optional AI Care upgrade.']
          : ['Phase 1 主力商详页', 'HHOLOVE O Sitter 商详页承接蓝图', '突出 360° 2K 广角高清看护、定时出粮与独处高光抓拍，明确免费基础控制与可选 AI Care 升级边界。'],
        'pdp-fountain': isEn
          ? ['PHASE 1 PDP · TRANSPARENT SCOPE', 'HHOLOVE Water Fountain PDP Blueprint', 'Focuses on quiet filtered circulating water and easy cleaning; honestly explains that per-pet drinking logs are captured when paired in view of DonutAI Camera / YUNO / O Sitter.']
          : ['Phase 1 商详页 · 诚实能力口径', 'HHOLOVE 循环活水饮水机商详页蓝图', '聚焦静音循环活水、多重滤芯净水与易拆洗维护；诚实标注“与 DonutAI / YUNO / O Sitter 等视觉设备搭配摆放时可自动记录个体饮水频次”，并承接滤芯复购。'],
        'pdp-bundles': isEn
          ? ['HIGH-AOV STRATEGIC ENTRY', 'Household Care Bundles Blueprint', 'Repositions bundles from “discount packs” into “complete cross-device pet profile kits” (Smart Care Pro Duo, Everyday Care Duo, YUNO Double) with unified AI Care pairing.']
          : ['高客单战略入口', '全屋照护与多宠套装蓝图', '将 Bundles 从“凑单打折”升级为“一次配齐跨设备完整宠物档案方案”（Smart Care Pro Duo / Everyday Care Duo / YUNO Double），匹配对应 AI Care 联购优惠。'],
        supplies: isEn
          ? ['REPEAT-BUY FAST LANE', 'Tofu Litter, Filters & Liners Refills', 'Dedicated repeat-purchase hub in Shop Mega Menu & Footer so returning owners reorder tofu blend litter, waste liners, and fountain filters in two clicks.']
          : ['老客复购快车道', '混合豆腐猫砂、滤芯与集便袋耗材复购', '在导航“选购”第 1 顺位大菜单与页脚保留极速复购入口，按设备型号精准匹配猫砂、垃圾袋与饮水机滤芯，支持定期订阅配送。'],
        'story-detail': isEn
          ? ['REAL HOUSEHOLD STORY TEMPLATE', 'Before → AI Care Signal → Owner Action', 'Full story page structure: Household & pet profile → Original blind spot → Actual App baseline & clips → Action taken → Outcome & devices used (with direct shop link).']
          : ['真实家庭故事详情页蓝图', '发现前 → AI Care 信号 → 主人行动', '单篇完整案例结构：宠物与家庭背景 → 原本的照护盲区 → App 真实连续趋势与片段证据 → 主人采取的行动与结果 → 所用设备与 AI Care 直购入口。'],
      };
      const fallback = map[id] || map['pdp-yuno'];
      const footCtaHtml = `
        <div class="drawer-foot-cta">
          <button type="button" class="btn btn-brand" data-drawer="blueprint">${isEn ? 'View Full Site Blueprint' : '查看全站蓝图与三阶段排期'}</button>
          <button type="button" class="btn btn-outline" data-drawer="plans-matrix">${isEn ? 'Compare AI Care Plans' : '查看 AI Care 权益矩阵'}</button>
        </div>
      `;
      return {
        kicker: fallback[0],
        title: fallback[1],
        html: `
          <p class="drawer-lead">${fallback[2]}</p>
          <div class="drawer-callout">${isEn
            ? 'All secondary pages share the same Warm Tech brand system, free-vs-paid AI Care disclosure, and direct conversion paths.'
            : '全站所有二级与三级落地页均共用同一套 Warm Tech 视觉系统、透明免费/付费 AI Care 口径与直达加购链路。'}</div>
          ${footCtaHtml}
        `,
      };
    }

    return drawers[id];
  }

  /* ==================== DOM 引用 ==================== */
  const els = {
    html: document.documentElement,
    megaPanel: document.getElementById('mega-panel'),
    mobileDrawer: document.getElementById('mobile-drawer'),
    mobileBody: document.getElementById('mobile-menu-body'),
    mobileToggle: document.getElementById('mobile-toggle'),
    heroWhisperBody: document.getElementById('hero-whisper-body'),
    sceneTrack: document.getElementById('scene-track'),
    sceneProgressFill: document.getElementById('scene-progress-fill'),
    scenePrevBtn: document.getElementById('scene-prev-btn'),
    sceneNextBtn: document.getElementById('scene-next-btn'),
    sceneMobileDialog: document.getElementById('scene-mobile-dialog'),
    sceneDialogShell: document.getElementById('scene-dialog-shell'),
    appJumpBanner: document.getElementById('app-jump-banner'),
    appJumpText: document.getElementById('app-jump-text'),
    appJumpBack: document.getElementById('app-jump-back'),
    iphoneFrame: document.getElementById('iphone-frame'),
    appSyncChip: document.getElementById('app-sync-chip'),
    appPetAvatars: document.getElementById('app-pet-avatars'),
    appFeed: document.getElementById('app-feed'),
    bubblesLeft: document.getElementById('bubbles-left'),
    bubblesRight: document.getElementById('bubbles-right'),
    tierPricingFootnote: document.getElementById('tier-pricing-footnote'),
    shelfGuidance: document.getElementById('shelf-guidance'),
    hwGrid: document.getElementById('hw-grid'),
    storiesGrid: document.getElementById('stories-grid'),
    privacyVisualStage: document.getElementById('privacy-visual-stage'),
    pvShutterToggle: document.getElementById('pv-shutter-toggle'),
    faqList: document.getElementById('faq-list'),
    newsletterForm: document.getElementById('newsletter-form'),
    newsletterEmail: document.getElementById('newsletter-email'),
    newsletterStatus: document.getElementById('newsletter-status'),
    sideDrawer: document.getElementById('side-drawer'),
    drawerKicker: document.getElementById('drawer-kicker'),
    drawerTitle: document.getElementById('drawer-title'),
    drawerBody: document.getElementById('drawer-body'),
    drawerClose: document.getElementById('drawer-close'),
  };

  /* ==================== 渲染函数 ==================== */
  function applyStaticI18n() {
    const dict = I18N[state.lang];
    const donutUi = getDonutUi(state.lang);
    const dynamicI18n = {
      promo_text: donutUi.promoText,
      promo_cta: donutUi.promoCta,
      nl_title: donutUi.nlTitle,
      nl_sub: donutUi.nlSub,
      nl_btn: donutUi.nlBtn,
      ft_c2_donut: donutUi.footerLabel,
    };
    const isEn = state.lang === 'en';
    els.html.lang = isEn ? 'en' : 'zh-CN';
    els.html.dataset.lang = state.lang;
    els.html.dataset.mode = state.mode;
    document.title = isEn
      ? 'HHOLOVE AI Care — Warm Tech Unified Website Prototype'
      : 'HHOLOVE AI Care — Warm Tech 官网 AI 化合体原型';

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.dataset.i18n;
      if (dynamicI18n[key] !== undefined) node.textContent = dynamicI18n[key];
      else if (dict[key] !== undefined) node.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((node) => {
      const key = node.dataset.i18nHtml;
      if (dict[key] !== undefined) node.innerHTML = dict[key];
    });

    if (els.tierPricingFootnote) {
      els.tierPricingFootnote.textContent = isEn ? PRICING_CONFIG.noteEn : PRICING_CONFIG.noteZh;
    }

    syncPrivacyShutterUI();
    syncAppJumpBanner();
    syncNewsletterUI();

    /* 图片 alt 双语同步，确保英文模式零中文属性残留 */
    const heroPhoto = document.querySelector('.hero-photo');
    if (heroPhoto) {
      heroPhoto.alt = isEn
        ? 'Sunlit warm living room with real HHOLOVE YUNO smart feeder and two pets resting together on a woven rug'
        : '午后暖光现代客厅中，HHOLOVE YUNO 智能喂食器自然落地，两只爱宠温馨依偎在编织地毯上';
    }
    const pvPhoto = document.querySelector('.pv-bg-photo');
    if (pvPhoto) {
      pvPhoto.alt = isEn
        ? 'Privacy vision demo showing two pets beside a YUNO feeder with on-device human blur and pet-only tracking frames'
        : '暖光客厅中两只爱宠在 YUNO 旁的隐私识别示意';
    }

    /* 全页双语无障碍标签同步 */
    const ariaMap = [
      ['#cart-btn', '购物车与 AI Care 换购说明', 'Cart & AI Care bundle flow'],
      ['#mobile-toggle', '打开菜单', 'Open navigation menu'],
      ['#mobile-sheet', '移动端菜单', 'Mobile navigation'],
      ['#mobile-close-btn', '关闭菜单', 'Close navigation menu'],
      ['#drawer-close', '关闭抽屉', 'Close blueprint drawer'],
      ['#scene-track', '三大核心照护场景', 'Three core pet care scenarios'],
      ['#scene-prev-btn', '上一个场景', 'Previous scenario'],
      ['#scene-next-btn', '下一个场景', 'Next scenario'],
      ['#scene-bridge', '单机起步与多设备自动合并说明', 'Single-device start and automatic multi-device sync note'],
      ['.proto-bar', '原型评审控制栏', 'Prototype review controls'],
      ['.promo-strip', '商业权益公告', 'Promotional announcement'],
      ['.main-nav', '主导航', 'Main navigation'],
      ['.hero-whisper-card', '实时宠物状态胶囊', 'Live pet insight card'],
      ['.iphone-frame', 'HHOLOVE App 手机交互演示', 'HHOLOVE App interactive mockup'],
      ['.tier-clarity-band', '免费 App 与 AI Care 服务边界对照', 'Free App Core vs. AI Care comparison'],
      ['.trust-proof-strip', 'HHOLOVE 全球信任与合规认证', 'HHOLOVE global trust and compliance standards'],
      ['.asteria-stats', 'Asteria 训练与能力背书', 'Asteria training and AI capability highlights'],
      ['#privacy-visual-stage', '端侧人像打码与宠物橙色识别框隐私示意', 'On-device human pixel blur and pet-only tracking frame demo'],
      ['.proto-actions .seg:nth-of-type(1)', '视图模式', 'View mode'],
      ['.proto-actions .seg:nth-of-type(2)', '语言', 'Language'],
      ['.site-header .wordmark', 'HHOLOVE 首页', 'HHOLOVE Home'],
      ['.site-footer .wordmark', 'HHOLOVE 首页', 'HHOLOVE Home'],
      ['.whisper-switch', '切换示例宠物', 'Switch sample pet'],
      ['#app-pet-avatars', '切换宠物档案', 'Switch pet profile'],
      ['.app-seg-tabs', '查看维度', 'View dimension'],
      ['.filter-pills', '按选购分类筛选', 'Filter shopping categories'],
      ['.trust-guarantees', '安心购服务保障', 'Purchase assurance highlights'],
    ];
    ariaMap.forEach(([sel, zhTxt, enTxt]) => {
      const node = document.querySelector(sel);
      if (node) node.setAttribute('aria-label', isEn ? enTxt : zhTxt);
    });

    /* 语言切换按钮本身在 EN 模式下切为 ZH，确保全 DOM 彻底零汉字残留 */
    const zhLangBtn = document.querySelector('[data-set-lang="zh"]');
    if (zhLangBtn) {
      zhLangBtn.textContent = isEn ? 'ZH' : '中文';
      zhLangBtn.setAttribute('aria-label', isEn ? 'Switch language to Chinese' : '切换为中文');
    }
    const enLangBtn = document.querySelector('[data-set-lang="en"]');
    if (enLangBtn) {
      enLangBtn.setAttribute('aria-label', isEn ? 'Switch language to English' : '切换为英文');
    }
  }

  function syncPrivacyShutterUI() {
    if (!els.privacyVisualStage || !els.pvShutterToggle) return;
    const dict = I18N[state.lang];
    els.privacyVisualStage.classList.toggle('is-shuttered', state.privacyShuttered);
    els.pvShutterToggle.setAttribute('aria-pressed', String(state.privacyShuttered));
    els.pvShutterToggle.textContent = state.privacyShuttered ? dict.pv_shutter_btn_open : dict.pv_shutter_btn;
  }

  function syncAppJumpBanner() {
    if (!els.appJumpBanner || !els.appJumpText) return;
    if (!state.linkedFromScene) {
      els.appJumpBanner.hidden = true;
      els.appJumpText.textContent = '';
      return;
    }
    const sc = DATA.scenes[state.lang].find((s) => s.id === state.linkedFromScene);
    if (!sc) {
      els.appJumpBanner.hidden = true;
      els.appJumpText.textContent = '';
      return;
    }
    els.appJumpText.textContent = sc.jumpNotice;
    els.appJumpBanner.hidden = false;
  }

  function syncNewsletterUI() {
    const isEn = state.lang === 'en';
    if (els.newsletterEmail) {
      els.newsletterEmail.placeholder = isEn ? 'Enter your email address' : '输入你的常用邮箱';
    }
    if (!els.newsletterStatus) return;
    if (!state.newsletterState) {
      els.newsletterStatus.hidden = true;
      els.newsletterStatus.textContent = '';
      els.newsletterStatus.classList.remove('is-error');
      return;
    }
    els.newsletterStatus.hidden = false;
    if (state.newsletterState.type === 'err') {
      els.newsletterStatus.classList.add('is-error');
      els.newsletterStatus.textContent = isEn
        ? 'Please enter a valid email address.'
        : '请输入正确的电子邮箱格式。';
    } else {
      const donutUi = getDonutUi(state.lang);
      const lockedPackKey = state.newsletterState.pack || state.donutPack;
      const packLabel = DONUT_PREORDER_CONFIG.packs[state.lang][lockedPackKey]?.label || '';
      els.newsletterStatus.classList.remove('is-error');
      els.newsletterStatus.textContent = donutUi.isPreorder
        ? (isEn
          ? `Reserved (${state.newsletterState.email}${packLabel ? ' · ' + packLabel : ''}) — priority notice (${donutUi.shipWindow}) & owner offers locked.`
          : `早鸟通知已锁定（${state.newsletterState.email}${packLabel ? ' · ' + packLabel : ''}）— 将按「${donutUi.shipWindow}」优先通知并保留早鸟与套装礼遇。`)
        : (isEn
          ? `Subscribed (${state.newsletterState.email}${packLabel ? ' · ' + packLabel : ''}) — in-stock pack & owner bundle offer unlocked.`
          : `已登记（${state.newsletterState.email}${packLabel ? ' · ' + packLabel : ''}）— 现货套装与老客专属礼遇已就绪。`);
    }
  }

  function renderHeroWhisper() {
    const pet = DATA.heroWhisper[state.lang][state.heroPet];
    els.heroWhisperBody.innerHTML = `
      <strong>${pet.title}</strong>
      <p>${pet.desc}</p>
      <div class="whisper-chips">
        ${pet.chips.map((c) => `<span class="${c.tone === 'danger' ? 'is-danger' : c.tone === 'ok' ? 'is-ok' : ''}">${c.text}</span>`).join('')}
      </div>
    `;
    document.querySelectorAll('[data-hero-pet]').forEach((btn) => {
      const active = btn.dataset.heroPet === state.heroPet;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  const isMobileSceneViewport = () => window.matchMedia('(max-width: 768px)').matches;

  /* 官方 Figma HHOLOVE App 真实数据图卡片（中英独立 8 张原稿导图 + 纯白暖影承托壳 + 线稿占位） */
  function renderFrostedMetricHtml(sc, isDialog = false) {
    const card = sc.frostCard;
    const jumpAttrs = isDialog
      ? `data-dialog-jump-scene="${sc.id}" data-dialog-jump-pet="${sc.appTarget.pet}" data-dialog-jump-depth="${sc.appTarget.depth}" data-dialog-jump-diary="${sc.appTarget.openDiary ? '1' : '0'}"`
      : `data-jump-app-scene="${sc.id}" data-jump-app-pet="${sc.appTarget.pet}" data-jump-app-depth="${sc.appTarget.depth}" data-jump-app-diary="${sc.appTarget.openDiary ? '1' : '0'}"`;

    const badgeRowHtml = card.topChip
      ? `
        <div class="scene-chart-badge-row">
          <span class="scene-chart-chip"><i class="scene-chart-chip-dot" aria-hidden="true"></i>${card.topChip}</span>
          <span class="scene-chart-subnote">${card.topNote || ''}</span>
        </div>
      `
      : '';

    return `
      <div class="frost-metric-card">
        ${badgeRowHtml}
        <div class="scene-chart-media">
          <img class="scene-chart-img" src="${card.chartImg}" alt="${card.chartAlt}" loading="eager">
          <div class="scene-chart-wire" aria-hidden="true">
            <strong>${card.wireTitle}</strong>
            <span>${card.wireDesc}</span>
          </div>
        </div>
        <div class="frost-source-row">
          <span>${card.footerLabel}</span>
          <button type="button" class="frost-app-jump" ${jumpAttrs}>${sc.ctaAppLink}</button>
        </div>
      </div>
    `;
  }

  function renderScenes() {
    const list = DATA.scenes[state.lang];
    const donutUi = getDonutUi(state.lang);
    const isEn = state.lang === 'en';
    els.sceneTrack.innerHTML = list.map((sc, idx) => {
      const expanded = !isMobileSceneViewport() && state.expandedSceneId === sc.id;
      const ariaLabel = expanded
        ? (isEn ? `Collapse ${sc.name}` : `收起${sc.name}卡片`)
        : (isEn ? `Expand ${sc.name}` : `展开${sc.name}卡片`);
      return `
        <li class="scene-slide" data-scene-idx="${idx}">
          <article class="scene-card ${expanded ? 'is-expanded' : ''}" data-scene-id="${sc.id}" data-scene-idx="${idx}" role="group" aria-label="${sc.name}">
            <img class="scene-photo" src="${sc.img}" alt="${sc.name}" loading="eager">
            <div class="scene-scrim" aria-hidden="true"></div>
            <div class="scene-wire-bg" aria-hidden="true">
              <strong>${sc.wireLabel}</strong>
              <span>${sc.scope}</span>
            </div>

            <div class="scene-inner">
              <div class="scene-top-bar">
                <div class="scene-tags">
                  <span class="sc-pill">
                    <svg class="icon icon-xs" aria-hidden="true"><use href="#${sc.icon}"/></svg>
                    <span>${sc.name}</span>
                  </span>
                  <span class="sc-pill is-scope">${sc.scope}</span>
                </div>
                <button type="button" class="scene-toggle-btn" data-toggle-scene="${sc.id}" data-scene-idx="${idx}"
                        aria-expanded="${expanded}" aria-label="${ariaLabel}">
                  <svg class="icon"><use href="#i-plus"/></svg>
                </button>
              </div>

              <div class="scene-bottom-stage">
                <div class="scene-left-col">
                  <h3 class="scene-claim">${sc.claim}</h3>
                  <p class="scene-collapsed-hint">${sc.subHint}</p>

                  <div class="scene-expanded-copy">
                    <p class="scene-expanded-desc">${sc.desc}</p>
                    <div class="scene-expanded-devices">
                      ${sc.capabilities.map((c) => `<span class="sc-dev-chip">${c}</span>`).join('')}
                    </div>
                    <div class="scene-expanded-cta">
                      <button type="button" class="btn btn-brand" data-drawer="${sc.drawer}">
                        <span>${sc.ctaPrimary}</span>
                        <svg class="icon icon-sm"><use href="#i-arrow"/></svg>
                      </button>
                      <button type="button" class="btn btn-scene-ghost"
                              data-jump-app-scene="${sc.id}" data-jump-app-pet="${sc.appTarget.pet}"
                              data-jump-app-depth="${sc.appTarget.depth}" data-jump-app-diary="${sc.appTarget.openDiary ? '1' : '0'}">${sc.ctaApp}</button>
                    </div>
                    <button type="button" class="scene-donut-nudge" data-open-donut-pack="${sc.donutPack}">
                      <span class="scene-donut-dot" aria-hidden="true"></span>
                      <span>${escapeHtml(donutUi.sceneNudge(sc.id))}</span>
                      <svg class="icon icon-xs" aria-hidden="true"><use href="#i-arrow"/></svg>
                    </button>
                  </div>
                </div>

                <div class="scene-right-stack">
                  ${renderFrostedMetricHtml(sc)}
                </div>
              </div>
            </div>
          </article>
        </li>
      `;
    }).join('');
    const hasExpanded = !isMobileSceneViewport() && Boolean(state.expandedSceneId);
    if (els.sceneTrack) els.sceneTrack.classList.toggle('has-expanded', hasExpanded);
    updateSceneSliderChrome();
  }

  /* 无重建切换桌面端展开态，确保 500ms 宽度缓动流畅播放且焦点原地保留 */
  function syncSceneExpandedClasses() {
    const isEn = state.lang === 'en';
    const list = DATA.scenes[state.lang];
    const hasExpanded = !isMobileSceneViewport() && Boolean(state.expandedSceneId);
    if (els.sceneTrack) els.sceneTrack.classList.toggle('has-expanded', hasExpanded);
    els.sceneTrack.querySelectorAll('.scene-card').forEach((card) => {
      const id = card.dataset.sceneId;
      const sc = list.find((item) => item.id === id);
      const expanded = hasExpanded && state.expandedSceneId === id;
      card.classList.toggle('is-expanded', expanded);
      const btn = card.querySelector('.scene-toggle-btn');
      if (btn && sc) {
        btn.setAttribute('aria-expanded', String(expanded));
        btn.setAttribute('aria-label', expanded
          ? (isEn ? `Collapse ${sc.name}` : `收起${sc.name}卡片`)
          : (isEn ? `Expand ${sc.name}` : `展开${sc.name}卡片`));
      }
    });
  }

  function getTrackPaddingStart() {
    const st = window.getComputedStyle(els.sceneTrack);
    return parseFloat(st.paddingLeft) || 0;
  }

  function getCollapsedSlideStride() {
    const st = window.getComputedStyle(els.sceneTrack);
    const gap = parseFloat(st.columnGap || st.gap) || 22;
    const anyCollapsed = els.sceneTrack.querySelector('.scene-card:not(.is-expanded)');
    const cardW = anyCollapsed
      ? anyCollapsed.getBoundingClientRect().width
      : (window.innerWidth <= 768 ? Math.min(312, window.innerWidth * 0.8) : (window.innerWidth <= 1120 ? 410 : 472));
    return cardW + gap;
  }

  function scrollTrackToSlide(idx, smooth = true) {
    const slides = els.sceneTrack.querySelectorAll('.scene-slide');
    const target = slides[idx];
    if (!target) return;
    const padStart = getTrackPaddingStart();
    const maxScroll = Math.max(0, els.sceneTrack.scrollWidth - els.sceneTrack.clientWidth);
    const left = Math.min(maxScroll, Math.max(0, target.offsetLeft - padStart));
    els.sceneTrack.scrollTo({ left, behavior: smooth ? 'smooth' : 'instant' });
  }

  function updateSceneSliderChrome() {
    if (!els.sceneTrack || !els.sceneProgressFill) return;
    const maxScroll = Math.max(0, els.sceneTrack.scrollWidth - els.sceneTrack.clientWidth);
    const ratio = maxScroll > 1 ? Math.min(1, Math.max(0, els.sceneTrack.scrollLeft / maxScroll)) : 1;
    const scale = maxScroll > 1 ? Math.max(0.16, ratio) : 1;
    els.sceneProgressFill.style.transform = `scaleX(${scale.toFixed(4)})`;
    if (els.scenePrevBtn) els.scenePrevBtn.disabled = els.sceneTrack.scrollLeft <= 4;
    if (els.sceneNextBtn) els.sceneNextBtn.disabled = maxScroll <= 4 || els.sceneTrack.scrollLeft >= maxScroll - 4;
  }

  /* 计算轨道所有去重后的真实停靠位置（已钳制到 [0, maxScroll]，避免末端回退跳过中间卡） */
  function getValidSnapPositions() {
    const padStart = getTrackPaddingStart();
    const maxScroll = Math.max(0, els.sceneTrack.scrollWidth - els.sceneTrack.clientWidth);
    const slides = Array.from(els.sceneTrack.querySelectorAll('.scene-slide'));
    const raw = slides.map((sl) => Math.round(Math.min(maxScroll, Math.max(0, sl.offsetLeft - padStart))));
    const stops = [];
    raw.forEach((pos) => {
      if (!stops.length || Math.abs(pos - stops[stops.length - 1]) > 6) {
        stops.push(pos);
      }
    });
    return stops;
  }

  let sceneNavTimer = null;
  let sceneNavSettleTimer = null;

  function stepSceneTrack(delta) {
    const slides = els.sceneTrack.querySelectorAll('.scene-slide');
    if (!slides.length) return;
    if (sceneNavTimer) window.clearTimeout(sceneNavTimer);
    if (sceneNavSettleTimer) window.clearTimeout(sceneNavSettleTimer);

    if (state.expandedSceneId) {
      const curIdx = DATA.scenes[state.lang].findIndex((s) => s.id === state.expandedSceneId);
      const nextIdx = Math.max(0, Math.min(slides.length - 1, (curIdx < 0 ? 0 : curIdx) + delta));
      const stride = getCollapsedSlideStride();
      state.expandedSceneId = null;
      syncSceneExpandedClasses();
      const targetLeft = Math.max(0, Math.round(nextIdx * stride));
      sceneNavTimer = window.setTimeout(() => {
        const maxScroll = Math.max(0, els.sceneTrack.scrollWidth - els.sceneTrack.clientWidth);
        els.sceneTrack.scrollTo({ left: Math.min(maxScroll, targetLeft), behavior: 'smooth' });
      }, 220);
      sceneNavSettleTimer = window.setTimeout(() => {
        scrollTrackToSlide(nextIdx, false);
        updateSceneSliderChrome();
      }, 580);
    } else {
      const stops = getValidSnapPositions();
      const curScroll = els.sceneTrack.scrollLeft;
      let stopIdx = 0;
      let bestDist = Infinity;
      stops.forEach((pos, idx) => {
        const dist = Math.abs(pos - curScroll);
        if (dist < bestDist) { bestDist = dist; stopIdx = idx; }
      });
      const nextStopIdx = Math.max(0, Math.min(stops.length - 1, stopIdx + delta));
      els.sceneTrack.scrollTo({ left: stops[nextStopIdx], behavior: 'smooth' });
      sceneNavSettleTimer = window.setTimeout(updateSceneSliderChrome, 340);
    }
  }

  function renderMobileSceneDialog() {
    if (state.mobileSceneIdx === null) return;
    const list = DATA.scenes[state.lang];
    const donutUi = getDonutUi(state.lang);
    const idx = Math.max(0, Math.min(list.length - 1, state.mobileSceneIdx));
    const sc = list[idx];
    const isEn = state.lang === 'en';
    els.sceneDialogShell.innerHTML = `
      <div class="scene-dialog-scroll">
        <div class="scene-dialog-hero">
          <img src="${sc.img}" alt="${sc.name}">
          <div class="scene-dialog-hero-top">
            <div class="scene-tags">
              <span class="sc-pill">
                <svg class="icon icon-xs" aria-hidden="true"><use href="#${sc.icon}"/></svg>
                <span>${sc.name}</span>
              </span>
              <span class="sc-pill is-scope">${sc.scope}</span>
            </div>
            <button type="button" class="scene-toggle-btn" id="scene-dialog-close" data-close-scene-dialog
                    aria-label="${isEn ? `Close ${sc.name}` : `收起${sc.name}`}">
              <svg class="icon"><use href="#i-close"/></svg>
            </button>
          </div>
        </div>

        <div class="scene-dialog-content">
          <h2 id="scene-dialog-title">${sc.claim}</h2>
          <p class="scene-dialog-desc">${sc.desc}</p>
          <div class="scene-expanded-devices" style="margin-top:0;">
            ${sc.capabilities.map((c) => `<span class="sc-dev-chip">${c}</span>`).join('')}
          </div>
          ${renderFrostedMetricHtml(sc, true)}
          <button type="button" class="scene-donut-nudge" data-dialog-donut-pack="${sc.donutPack}">
            <span>
              <span class="scene-donut-dot" aria-hidden="true"></span>
              <span>${escapeHtml(donutUi.sceneNudge(sc.id))}</span>
            </span>
            <svg class="icon icon-xs" aria-hidden="true"><use href="#i-arrow"/></svg>
          </button>
          <button type="button" class="btn btn-scene-ghost scene-dialog-secondary"
                  data-dialog-jump-scene="${sc.id}" data-dialog-jump-pet="${sc.appTarget.pet}"
                  data-dialog-jump-depth="${sc.appTarget.depth}" data-dialog-jump-diary="${sc.appTarget.openDiary ? '1' : '0'}">
            ${sc.ctaApp}
          </button>
        </div>
      </div>

      <div class="scene-dialog-footer">
        <button type="button" class="btn btn-brand" data-dialog-drawer="${sc.drawer}">
          <span>${sc.ctaPrimary}</span>
          <svg class="icon icon-sm"><use href="#i-arrow"/></svg>
        </button>
        <div class="scene-dialog-arrows">
          <button type="button" class="dialog-arrow-btn" data-dialog-step="-1"
                  aria-label="${isEn ? 'Previous scenario' : '上一个场景'}" ${idx === 0 ? 'disabled' : ''}>
            <svg class="icon icon-sm"><use href="#i-arrow-left"/></svg>
          </button>
          <button type="button" class="dialog-arrow-btn" data-dialog-step="1"
                  aria-label="${isEn ? 'Next scenario' : '下一个场景'}" ${idx === list.length - 1 ? 'disabled' : ''}>
            <svg class="icon icon-sm"><use href="#i-arrow"/></svg>
          </button>
        </div>
      </div>
    `;
  }

  function openSceneMobileDialog(idx, triggerEl) {
    state.mobileSceneIdx = idx;
    state.mobileSceneTrigger = triggerEl || null;
    renderMobileSceneDialog();
    els.sceneMobileDialog.hidden = false;
    document.body.classList.add('lock-scroll');
    scrollTrackToSlide(idx, false);
    updateSceneSliderChrome();
    document.getElementById('scene-dialog-close')?.focus();
  }

  function closeSceneMobileDialog(restoreFocus = true) {
    const lastIdx = state.mobileSceneIdx;
    state.mobileSceneIdx = null;
    els.sceneMobileDialog.hidden = true;
    els.sceneDialogShell.innerHTML = '';
    if (els.sideDrawer.hidden && els.mobileDrawer.hidden) {
      document.body.classList.remove('lock-scroll');
    }
    if (restoreFocus) {
      const targetBtn = lastIdx !== null
        ? els.sceneTrack.querySelector(`.scene-toggle-btn[data-scene-idx="${lastIdx}"]`)
        : state.mobileSceneTrigger;
      targetBtn?.focus();
    }
    state.mobileSceneTrigger = null;
  }

  /* 从第 2 屏场景卡一键联动跳至第 3 屏竖屏手机样机对应宠物与记录，并同步迁移焦点避免 Tab 拉回或落到 body */
  let pulseTimer = null;
  function jumpFromSceneToApp(sceneId, petId, depth, openDiary) {
    state.linkedFromScene = sceneId;
    state.appPet = petId;
    state.appDepth = depth;
    state.diaryOpen = Boolean(openDiary);
    state.activeClipIdx = openDiary ? 0 : null;
    renderAppExperience();
    syncAppJumpBanner();

    const targetSec = document.getElementById('app-experience');
    if (targetSec) {
      targetSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const focusTarget = els.appJumpBack || els.appPetAvatars?.querySelector('.pet-avatar-btn.is-active');
    focusTarget?.focus({ preventScroll: true });

    if (els.iphoneFrame) {
      els.iphoneFrame.classList.remove('is-linked-pulse');
      void els.iphoneFrame.offsetWidth;
      els.iphoneFrame.classList.add('is-linked-pulse');
      if (pulseTimer) window.clearTimeout(pulseTimer);
      pulseTimer = window.setTimeout(() => {
        els.iphoneFrame?.classList.remove('is-linked-pulse');
      }, 1500);
    }
  }

  let sceneExpandTimer1 = null;
  let sceneExpandTimer2 = null;

  function handleSceneActivate(id, idx, triggerEl) {
    if (isMobileSceneViewport()) {
      openSceneMobileDialog(idx, triggerEl);
      return;
    }
    if (sceneExpandTimer1) window.clearTimeout(sceneExpandTimer1);
    if (sceneExpandTimer2) window.clearTimeout(sceneExpandTimer2);

    const willExpand = state.expandedSceneId !== id;
    state.expandedSceneId = willExpand ? id : null;
    syncSceneExpandedClasses();
    if (willExpand) {
      window.requestAnimationFrame(() => scrollTrackToSlide(idx, true));
      sceneExpandTimer1 = window.setTimeout(() => {
        scrollTrackToSlide(idx, true);
        updateSceneSliderChrome();
      }, 280);
      sceneExpandTimer2 = window.setTimeout(() => {
        if (state.expandedSceneId === id) {
          scrollTrackToSlide(idx, false);
        }
        updateSceneSliderChrome();
      }, 540);
    } else {
      sceneExpandTimer2 = window.setTimeout(updateSceneSliderChrome, 540);
    }
  }

  /* 严格遵循状态语义色：14天均值虚线=#2DCCD3、异常折线=#FF7600、异常偏离点=#FF2200、健康折线=#34C759 */
  function buildBaselineSvg(pet) {
    const w = 280;
    const h = 114;
    const padX = 16;
    const padY = 14;
    const innerW = w - padX * 2;
    const innerH = h - padY * 2;
    const baseY = h - padY - (pet.baselinePct / 100) * innerH;
    const coords = pet.points.map((pt, i) => {
      const x = padX + (innerW / (pet.points.length - 1)) * i;
      const y = h - padY - (pt.pct / 100) * innerH;
      return { x, y, warn: pt.warn };
    });
    const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
    const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${(h - padY).toFixed(1)} L${coords[0].x.toFixed(1)},${(h - padY).toFixed(1)} Z`;

    const isAlertCurve = pet.chartTone === 'danger';
    const curveColor = isAlertCurve ? 'var(--brand)' : 'var(--ok)';
    const gradId = `areaGrad-${pet.id}`;

    return `
      <svg class="spark-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${pet.chartTitle}">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${curveColor}" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="${curveColor}" stop-opacity="0.01"/>
          </linearGradient>
        </defs>
        <line x1="${padX}" y1="${baseY.toFixed(1)}" x2="${w - padX}" y2="${baseY.toFixed(1)}"
              stroke="var(--cyan)" stroke-width="1.4" stroke-dasharray="4 4"/>
        <text x="${w - padX}" y="${(baseY - 4).toFixed(1)}" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--cyan-ink)">${pet.baselineTxt}</text>
        <path d="${areaPath}" fill="url(#${gradId})"/>
        <path d="${linePath}" fill="none" stroke="${curveColor}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        ${coords.map((c) => `
          ${c.warn ? `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="7.5" fill="var(--danger)" opacity="0.16"/>` : ''}
          <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${c.warn ? 4.4 : 3.4}"
                  fill="${c.warn ? 'var(--danger)' : 'var(--ok)'}" stroke="#FFFFFF" stroke-width="1.6"/>
        `).join('')}
      </svg>
    `;
  }

  function renderAppExperience() {
    const appData = DATA.app[state.lang];
    const pet = appData.pets.find((p) => p.id === state.appPet) || appData.pets[0];

    els.appSyncChip.textContent = pet.syncChip;

    /* 顶部多猫 CV 三色识别头像（1: #FF7600 橙 / 2: #2DCCD3 青 / 3: #5B6BFF 紫蓝） */
    els.appPetAvatars.innerHTML = appData.pets.map((p) => {
      const active = p.id === state.appPet;
      return `
        <button type="button" role="tab" class="pet-avatar-btn ${active ? 'is-active' : ''}"
                data-app-pet="${p.id}" data-pet-slot="${p.slot}" aria-selected="${active}">
          <span class="pet-cv-ring" aria-hidden="true">
            <span class="pet-emoji">${p.emoji}</span>
            <i class="pet-cv-dot"></i>
          </span>
          <strong>${p.name}</strong>
          <small>${p.role}</small>
        </button>
      `;
    }).join('');

    document.querySelectorAll('[data-depth]').forEach((btn) => {
      const active = btn.dataset.depth === state.appDepth;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const badgeCls = pet.badgeTone === 'danger' ? 'is-danger' : pet.badgeTone === 'warn' ? 'is-warn' : '';

    if (state.appDepth === 'today') {
      els.appFeed.innerHTML = `
        <div class="app-summary-card">
          <div class="app-summary-top">
            <strong>${pet.summaryTitle}</strong>
            <span class="app-badge ${badgeCls}">${pet.badge}</span>
          </div>
          <div class="app-mini-metrics">
            ${pet.metrics.map((m) => `
              <div class="mini-metric ${m.tone === 'danger' ? 'is-danger' : ''}">
                <span>${m.label}</span>
                <b>${m.val}</b>
              </div>`).join('')}
          </div>
        </div>
        <div class="app-timeline">
          ${pet.events.map((ev) => `
            <div class="app-event">
              <div class="app-event-time">
                <i class="ev-dot ${ev.dot === 'danger' ? 'is-danger' : ev.dot === 'warn' ? 'is-warn' : ''}" aria-hidden="true"></i>
                <time>${ev.time}</time>
              </div>
              <div>
                <strong>${ev.title}</strong>
                <div class="app-event-meta">
                  <small>${ev.method}</small>
                  <span class="ev-src ${ev.isAi ? 'is-ai' : ''}">${ev.src}</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (state.appDepth === 'trends') {
      const chartBadgeCls = pet.chartTone === 'danger' ? 'is-danger' : '';
      els.appFeed.innerHTML = `
        <div class="app-chart-card">
          <div class="chart-head-row">
            <div class="chart-title">${pet.chartTitle}</div>
            <span class="app-badge ${chartBadgeCls}">${pet.chartBadge}</span>
          </div>
          <span class="chart-caliber">${pet.caliber}</span>
          ${buildBaselineSvg(pet)}
          <div class="chart-days">
            ${pet.points.map((pt) => `<span>${pt.day}</span>`).join('')}
          </div>
        </div>
        <div class="app-note-box ${pet.chartTone === 'danger' ? 'is-danger' : ''}">${pet.trendNote}</div>
      `;
    } else {
      const isEn = state.lang === 'en';
      const hintTxt = state.diaryOpen
        ? (isEn ? 'Hide clips ▲' : '收起片段 ▲')
        : (isEn ? 'Preview clips ▼' : '展开片段清单 ▼');
      const clips = Array.isArray(pet.diaryClips) ? pet.diaryClips : [];
      const activeClip = state.activeClipIdx !== null && clips[state.activeClipIdx] ? clips[state.activeClipIdx] : null;
      const previewBox = activeClip ? `
        <div class="diary-preview-box" role="status">
          <strong>${isEn ? 'Prototype Clip Preview' : '原型片段回放示意'} · ${activeClip.time} (${activeClip.dur})</strong>
          <div>${activeClip.label} — ${isEn
            ? 'Live cloud MP4 clip plays here in the real HHOLOVE App.'
            : '正式 App 中将在此处播放对应云端高清原片片段。'}</div>
        </div>` : '';
      const clipsHtml = state.diaryOpen && clips.length
        ? `<div class="diary-clips">${clips.map((c, idx) => `
            <button type="button" class="diary-clip-row ${state.activeClipIdx === idx ? 'is-playing' : ''}"
                    data-diary-clip="${idx}" aria-pressed="${state.activeClipIdx === idx}">
              <span>▶ ${c.time} · ${c.label}</span>
              <small>${state.activeClipIdx === idx ? (isEn ? 'Previewing' : '示意中') : c.dur}</small>
            </button>`).join('')}${previewBox}</div>`
        : '';

      const alertDanger = pet.alertTone === 'danger';
      els.appFeed.innerHTML = `
        <div class="app-alert-card ${alertDanger ? 'is-danger' : ''}">
          <span class="app-badge ${alertDanger ? 'is-danger' : ''}">${pet.alertTag}</span>
          <h4>${pet.alertTitle}</h4>
          <p>${pet.alertDesc}</p>
          <div class="app-advice">${pet.alertAdvice}</div>
        </div>
        <div class="app-diary-card">
          <button type="button" class="diary-toggle-btn" data-toggle-diary aria-expanded="${state.diaryOpen}">
            <div class="app-diary-top">
              <span class="diary-eyebrow">AI Diary · Daily Highlights</span>
              <span class="diary-toggle-hint">${hintTxt}</span>
            </div>
            <strong>${pet.diaryTitle}</strong>
            <p>${pet.diaryDesc}</p>
          </button>
          ${clipsHtml}
        </div>
      `;
    }

    const renderBubble = (b, idx) => `
      <div class="bubble-card ${idx === 1 ? 'offset' : ''}">
        <div class="bubble-meta">
          <span class="b-src ${b.tone === 'warn' ? 'is-warn' : b.tone === 'brand' ? 'is-brand' : ''}">${b.src}</span>
          <span class="b-ai">${b.ai}</span>
        </div>
        <strong>${b.title}</strong>
        <p>${b.desc}</p>
      </div>
    `;
    els.bubblesLeft.innerHTML = pet.leftBubbles.map(renderBubble).join('');
    els.bubblesRight.innerHTML = pet.rightBubbles.map(renderBubble).join('');
  }

  function renderHardware() {
    const shelf = DATA.shelves[state.lang][state.shelf];
    const litterData = DATA.litterModels[state.lang];
    const activeLitter = litterData[state.litterModel];

    if (els.shelfGuidance) els.shelfGuidance.textContent = shelf.guidance;
    els.hwGrid.dataset.count = String(shelf.cards.length);

    document.querySelectorAll('[data-shelf]').forEach((btn) => {
      const active = btn.dataset.shelf === state.shelf;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    els.hwGrid.innerHTML = shelf.cards.map((card) => {
      if (card.type === 'litter-switcher') {
        const modelBtns = Object.entries(litterData).map(([key, item]) => `
          <button type="button" class="model-chip ${key === state.litterModel ? 'is-active' : ''}"
                  data-litter-model="${key}">${item.label}</button>
        `).join('');

        return `
          <article class="hw-card">
            <div>
              <div class="hw-card-top">
                <span class="hw-badge is-neutral">${card.badge}</span>
                <span class="hw-scope">${card.scope}</span>
              </div>
              <div class="hw-media" style="margin-top:14px;">
                <img src="${activeLitter.img}" alt="${activeLitter.label}" loading="eager">
                <span class="wire-prod-label">${activeLitter.label} · ${state.lang === 'zh' ? '产品图占位' : 'Product Image'}</span>
              </div>
              <div class="model-switcher" style="margin-top:14px;" role="group" aria-label="${card.name}">
                ${modelBtns}
              </div>
              <h3 style="margin-top:10px;">HHOLOVE ${activeLitter.label}</h3>
              <p class="hw-pitch">${activeLitter.pitch}</p>
            </div>
            <div>
              <div class="hw-caps">
                ${activeLitter.caps.map((c) => `<span class="hw-cap">${c}</span>`).join('')}
              </div>
              <div class="hw-bottom" style="margin-top:16px;">
                <div class="hw-price">
                  <strong>${activeLitter.price}</strong>
                  <small>${activeLitter.priceNote}</small>
                </div>
                <button type="button" class="btn btn-dark" data-drawer="${card.drawer}">
                  <span>${card.cta}</span>
                  <svg class="icon icon-xs"><use href="#i-arrow"/></svg>
                </button>
              </div>
            </div>
          </article>
        `;
      }

      if (card.type === 'donut-preorder') {
        const donutUi = getDonutUi(state.lang);
        const packsMap = DONUT_PREORDER_CONFIG.packs[state.lang];
        const activePack = packsMap[state.donutPack] || packsMap['2'];
        const packBtns = ['1', '2', '3'].map((k) => {
          const item = packsMap[k];
          const isActive = k === state.donutPack;
          return `
            <button type="button" class="model-chip ${isActive ? 'is-active' : ''}"
                    data-donut-pack="${k}" aria-pressed="${isActive}">${item.chipLabel || item.label}</button>
          `;
        }).join('');

        return `
          <article class="hw-card is-donut">
            <div>
              <div class="hw-card-top">
                <span class="hw-badge is-cyan">${escapeHtml(donutUi.shelfBadge)}</span>
                <span class="hw-scope">${card.scope}</span>
              </div>
              <div class="hw-media is-donut-stage" style="margin-top:14px;">
                <div class="donut-art">
                  <img class="donut-real-photo" src="./assets/donutai.png" alt="${card.name}" loading="eager">
                  <span class="donut-caption">${card.donutCaption}</span>
                </div>
                <span class="wire-prod-label">${escapeHtml(donutUi.wireLabel)}</span>
              </div>
              <div class="model-switcher" style="margin-top:14px;" role="group" aria-label="${state.lang === 'zh' ? 'DonutAI 套装规格切换' : 'DonutAI pack selector'}">
                ${packBtns}
              </div>
              <h3 style="margin-top:10px;">${card.name}</h3>
              <p class="donut-pack-meta">${activePack.sceneSummary}</p>
              <p class="hw-pitch">${activePack.pitch}</p>
            </div>
            <div>
              <div class="hw-caps">
                ${donutUi.packCaps(activePack).map((c) => `<span class="hw-cap">${escapeHtml(c)}</span>`).join('')}
              </div>
              <div class="hw-bottom" style="margin-top:16px;">
                <div class="hw-price">
                  <strong>${escapeHtml(donutUi.packPrice(activePack))}</strong>
                  <small>${escapeHtml(donutUi.shortShip)}</small>
                </div>
                <button type="button" class="btn btn-brand" data-drawer="${card.drawer}">
                  <span>${escapeHtml(donutUi.shelfCta)}</span>
                  <svg class="icon icon-xs"><use href="#i-arrow"/></svg>
                </button>
              </div>
            </div>
          </article>
        `;
      }

      const mediaInner = card.dualVisual
        ? `
          <div class="hw-dual-stage">
            <img src="${card.img}" alt="${card.name}" loading="eager">
            <img class="is-back" src="${card.img}" alt="" aria-hidden="true" loading="eager">
            <span class="hw-dual-pill" aria-hidden="true">× 2</span>
          </div>
          <span class="wire-prod-label">${card.wire}</span>
        `
        : `
          <img src="${card.img}" alt="${card.name}" loading="eager">
          <span class="wire-prod-label">${card.wire}</span>
        `;

      return `
        <article class="hw-card ${card.featured ? 'is-featured' : ''}">
          <div>
            <div class="hw-card-top">
              <span class="hw-badge ${card.featured ? '' : 'is-neutral'}">${card.badge}</span>
              <span class="hw-scope">${card.scope}</span>
            </div>
            <div class="hw-media" style="margin-top:14px;">
              ${mediaInner}
            </div>
            <h3 style="margin-top:14px;">${card.name}</h3>
            <p class="hw-pitch">${card.pitch}</p>
            ${card.honestNote ? `<p class="hw-honest-note">${card.honestNote}</p>` : ''}
          </div>
          <div>
            <div class="hw-caps">
              ${card.caps.map((c) => `<span class="hw-cap">${c}</span>`).join('')}
            </div>
            <div class="hw-bottom" style="margin-top:16px;">
              <div class="hw-price">
                <strong>${card.price}</strong>
                <small>${card.priceNote}</small>
              </div>
              <button type="button" class="btn ${card.featured ? 'btn-brand' : 'btn-outline'}" data-drawer="${card.drawer}">
                <span>${card.cta}</span>
                <svg class="icon icon-xs"><use href="#i-arrow"/></svg>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderStories() {
    const list = DATA.stories[state.lang];
    const readMore = state.lang === 'zh' ? '查看完整故事 →' : 'Read Full Story →';
    els.storiesGrid.innerHTML = list.map((st) => `
      <article class="story-card">
        <div>
          <div class="story-meta">
            <span class="story-tag">${st.tag}</span>
            <span class="story-gear">${st.gear}</span>
          </div>
          <h3>${st.title}</h3>
          <div class="story-flow">
            <div class="story-step"><strong>${st.before[0]}</strong>${st.before[1]}</div>
            <div class="story-step"><strong>${st.signal[0]}</strong>${st.signal[1]}</div>
            <div class="story-step"><strong>${st.action[0]}</strong>${st.action[1]}</div>
          </div>
        </div>
        <div class="story-foot">
          <span>${st.author}</span>
          <button type="button" class="text-btn" style="font-size:12.5px;" data-drawer="${st.drawer}">${readMore}</button>
        </div>
      </article>
    `).join('');
  }

  function renderFaqs() {
    const list = DATA.faqs[state.lang];
    const donutUi = getDonutUi(state.lang);
    els.faqList.innerHTML = list.map((item, idx) => {
      const answerText = idx === 1 ? donutUi.faqAnswer : item.a;
      return `
        <details class="faq-item" ${idx === 0 ? 'open' : ''}>
          <summary>
            <span>${item.q}</span>
            <svg class="icon icon-sm"><use href="#i-plus"/></svg>
          </summary>
          <div class="faq-answer">${escapeHtml(answerText)}</div>
        </details>
      `;
    }).join('');
  }

  /* ==================== Mega Menu & 移动端抽屉 ==================== */
  function closeMega(restoreFocus = false) {
    const closingId = state.activeMega;
    const focusWasInside = Boolean(els.megaPanel && els.megaPanel.contains(document.activeElement));
    state.activeMega = null;
    els.megaPanel.hidden = true;
    els.megaPanel.innerHTML = '';
    document.querySelectorAll('[data-mega]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
    if (restoreFocus && closingId && (focusWasInside || document.activeElement === document.body)) {
      document.querySelector(`[data-mega="${closingId}"]`)?.focus({ preventScroll: true });
    }
  }

  function openMega(id) {
    const menu = DATA.mega[state.lang][id];
    if (!menu) return;
    state.activeMega = id;
    document.querySelectorAll('[data-mega]').forEach((b) => {
      b.setAttribute('aria-expanded', String(b.dataset.mega === id));
    });

    if (menu.layout === 'petkit-showcase') {
      const donutUi = getDonutUi(state.lang);
      const listHtml = menu.collections.map((it) => {
        const badgeText = it.drawer === 'pdp-donut' ? donutUi.megaBadge : it.badge;
        const badgeHtml = badgeText
          ? `<span class="mega-item-badge is-${it.badgeTone || 'new'}">${escapeHtml(badgeText)}</span>`
          : '';
        if (it.href) {
          return `<a class="mega-col-item" href="${it.href}"><span>${it.label}</span>${badgeHtml}</a>`;
        }
        return `<button type="button" class="mega-col-item" data-drawer="${it.drawer}"><span>${it.label}</span>${badgeHtml}</button>`;
      }).join('');

      const cardsHtml = menu.featuredCards.map((card) => `
        <button type="button" class="mega-showcase-card" data-drawer="${card.drawer}" aria-label="${card.title}${card.tag ? ` · ${card.tag}` : ''}">
          <img src="${card.img}" alt="" loading="eager">
          <div class="mega-showcase-scrim" aria-hidden="true"></div>
          <div class="mega-showcase-copy">
            ${card.tag ? `<span class="mega-showcase-tag">${card.tag}</span>` : ''}
            <strong class="mega-showcase-title">${card.title}</strong>
          </div>
          <div class="mega-showcase-wire" aria-hidden="true">
            <strong>${card.title}</strong>
            <span>${card.wireDesc}</span>
          </div>
        </button>
      `).join('');

      els.megaPanel.innerHTML = `
        <div class="wrap mega-shop-layout">
          <div class="mega-collection-col">
            <div class="mega-collection-title">${menu.collectionHeading}</div>
            <div class="mega-collection-list">${listHtml}</div>
          </div>
          <div class="mega-showcase-grid">${cardsHtml}</div>
        </div>
      `;
      els.megaPanel.hidden = false;
      return;
    }

    const colsHtml = menu.cols.map((col) => `
      <div class="mega-col">
        <h4>${col.heading}</h4>
        <div class="mega-col-list">
          ${col.items.map((it) => {
            const mediaHtml = it.img
              ? `<img src="${it.img}" alt="" loading="lazy">`
              : (it.donutIcon ? `<span class="mega-donut-thumb" aria-hidden="true"><svg class="icon"><use href="#i-camera"/></svg></span>` : '');
            if (it.href) {
              return `<a class="mega-link" href="${it.href}">${mediaHtml}<div><strong>${it.label}</strong><span>${it.sub}</span></div></a>`;
            }
            return `<button type="button" class="mega-link" data-drawer="${it.drawer}">${mediaHtml}<div><strong>${it.label}</strong><span>${it.sub}</span></div></button>`;
          }).join('')}
        </div>
      </div>
    `).join('');

    els.megaPanel.innerHTML = `
      <div class="wrap mega-layout">
        <div class="mega-lead">
          <h3>${menu.title}</h3>
          <p>${menu.desc}</p>
        </div>
        <div class="mega-cols ${menu.twoCols ? 'two-cols' : ''}">${colsHtml}</div>
      </div>
    `;
    els.megaPanel.hidden = false;
  }

  function renderMobileMenu() {
    const isEn = state.lang === 'en';
    const megaData = DATA.mega[state.lang];
    const sections = [
      { key: 'shop', label: I18N[state.lang].nav_shop },
      { key: 'care', label: I18N[state.lang].nav_care },
      { key: 'aicare', label: I18N[state.lang].nav_aicare },
      { key: 'why', label: I18N[state.lang].nav_why },
    ];
    const supportGroup = `
      <div class="mobile-group">
        <h4>${I18N[state.lang].nav_support}</h4>
        <div class="mobile-group-links">
          <a href="#faq" data-close-mobile>${isEn ? 'FAQ & Purchase Assurance' : '常见问题与安心保障'}</a>
          <button type="button" data-drawer="plans-matrix">${isEn ? 'Free App vs. AI Care Plans' : '免费 App 与 AI Care 权益说明'}</button>
          <button type="button" data-drawer="cart-flow">${isEn ? 'Bundle & Cart Switching Guide' : '联购与购物车 6 档切换说明'}</button>
          <button type="button" data-drawer="blueprint">${isEn ? 'Full Site Blueprint & Phases 1–3' : '全站蓝图与 Phase 1–3 排期'}</button>
        </div>
      </div>
      <div class="mobile-group">
        <a class="btn btn-brand" style="width:100%;" href="#devices" data-close-mobile>${I18N[state.lang].header_cta}</a>
      </div>
    `;
    const donutUi = getDonutUi(state.lang);
    els.mobileBody.innerHTML = sections.map((sec) => {
      const m = megaData[sec.key];
      const allItems = m.layout === 'petkit-showcase'
        ? m.collections
        : m.cols.flatMap((c) => c.items);
      return `
        <div class="mobile-group">
          <h4>${sec.label}</h4>
          <div class="mobile-group-links">
            ${allItems.map((it) => {
              const badgeText = it.drawer === 'pdp-donut' ? donutUi.megaBadge : it.badge;
              const badgeHtml = badgeText
                ? ` <span class="mega-item-badge is-${it.badgeTone || 'new'}">${escapeHtml(badgeText)}</span>`
                : '';
              return it.href
                ? `<a href="${it.href}" data-close-mobile>${it.label}${badgeHtml}</a>`
                : `<button type="button" data-drawer="${it.drawer}">${it.label}${badgeHtml}</button>`;
            }).join('')}
          </div>
        </div>
      `;
    }).join('') + supportGroup;
  }

  function openMobileDrawer() {
    closeMega();
    renderMobileMenu();
    els.mobileDrawer.hidden = false;
    els.mobileToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('lock-scroll');
    document.getElementById('mobile-close-btn')?.focus();
  }

  function closeMobileDrawer(restoreFocus = true) {
    const wasOpen = !els.mobileDrawer.hidden;
    els.mobileDrawer.hidden = true;
    els.mobileBody.innerHTML = '';
    els.mobileToggle.setAttribute('aria-expanded', 'false');
    if (els.sideDrawer.hidden && els.sceneMobileDialog.hidden) document.body.classList.remove('lock-scroll');
    if (restoreFocus && wasOpen) els.mobileToggle?.focus();
  }

  /* ==================== 右侧通用蓝图抽屉 ==================== */
  function openDrawer(id, triggerEl) {
    /* 若触发按钮来自即将关闭清空的移动汉堡菜单或 Mega Menu，则将焦点归位锚点绑定到持久存在的入口按钮；若来自已打开的抽屉内部，则保留最初页面触发焦点 */
    const isFromInsideDrawer = Boolean(triggerEl && els.sideDrawer.contains(triggerEl));
    let restoreTarget = triggerEl || null;
    if (restoreTarget && els.mobileDrawer.contains(restoreTarget)) {
      restoreTarget = els.mobileToggle;
    } else if (restoreTarget && els.megaPanel.contains(restoreTarget)) {
      restoreTarget = document.querySelector(`[data-mega="${state.activeMega}"]`) || document.querySelector('.site-header .wordmark');
    }
    closeMega();
    closeMobileDrawer(false);
    const content = getDrawerContent(id, state.lang);
    state.activeDrawer = id;
    if (!isFromInsideDrawer && restoreTarget) {
      state.lastFocusEl = restoreTarget;
      /* 若触发器位于可能因切档或热刷新重渲染的容器（#hw-grid / #scene-track）内，记录稳定选择器确保关抽屉时仍能精准回焦 */
      if (els.hwGrid && els.hwGrid.contains(restoreTarget) && restoreTarget.dataset.drawer) {
        state.lastFocusSelector = `#hw-grid [data-drawer="${restoreTarget.dataset.drawer}"]`;
      } else if (els.sceneTrack && els.sceneTrack.contains(restoreTarget)) {
        const scCard = restoreTarget.closest('.scene-card[data-scene-id]');
        const scId = scCard?.dataset.sceneId;
        if (scId) {
          if (restoreTarget.classList.contains('scene-donut-nudge')) {
            state.lastFocusSelector = `.scene-card[data-scene-id="${scId}"] .scene-donut-nudge`;
          } else if (restoreTarget.dataset.drawer) {
            state.lastFocusSelector = `.scene-card[data-scene-id="${scId}"] [data-drawer="${restoreTarget.dataset.drawer}"]`;
          } else if (restoreTarget.classList.contains('scene-toggle-btn')) {
            state.lastFocusSelector = `.scene-card[data-scene-id="${scId}"] .scene-toggle-btn`;
          } else {
            state.lastFocusSelector = null;
          }
        } else {
          state.lastFocusSelector = null;
        }
      } else {
        state.lastFocusSelector = null;
      }
    }
    els.drawerKicker.textContent = content.kicker;
    els.drawerTitle.textContent = content.title;
    els.drawerBody.innerHTML = content.html;
    els.sideDrawer.hidden = false;
    document.body.classList.add('lock-scroll');
    els.drawerClose.focus();
  }

  function closeDrawer(restoreFocus = true) {
    const draftEl = document.getElementById('donut-preorder-email');
    if (draftEl) state.donutPreorderDraftEmail = draftEl.value;
    state.activeDrawer = null;
    els.sideDrawer.hidden = true;
    els.drawerKicker.textContent = '';
    els.drawerTitle.textContent = '';
    els.drawerBody.innerHTML = '';
    if (els.mobileDrawer.hidden && els.sceneMobileDialog.hidden) {
      document.body.classList.remove('lock-scroll');
    }
    if (restoreFocus) {
      const rebuiltTarget = state.lastFocusSelector ? document.querySelector(state.lastFocusSelector) : null;
      const target = (state.lastFocusEl && state.lastFocusEl.isConnected)
        ? state.lastFocusEl
        : (rebuiltTarget && rebuiltTarget.isConnected
          ? rebuiltTarget
          : (els.mobileToggle && els.mobileToggle.offsetParent !== null ? els.mobileToggle : document.querySelector('.site-header .wordmark')));
      if (target && typeof target.focus === 'function') {
        target.focus();
      }
    }
    state.lastFocusEl = null;
    state.lastFocusSelector = null;
  }

  /* ==================== 全量刷新 ==================== */
  function renderAll() {
    applyStaticI18n();
    renderHeroWhisper();
    renderScenes();
    renderAppExperience();
    renderHardware();
    renderStories();
    renderFaqs();
    if (state.activeMega) openMega(state.activeMega);
    else els.megaPanel.innerHTML = '';

    if (!els.mobileDrawer.hidden) renderMobileMenu();
    else els.mobileBody.innerHTML = '';

    if (state.mobileSceneIdx !== null && !els.sceneMobileDialog.hidden) {
      const focusInDialog = els.sceneMobileDialog.contains(document.activeElement);
      renderMobileSceneDialog();
      if (focusInDialog || document.activeElement === document.body) {
        document.getElementById('scene-dialog-close')?.focus();
      }
    } else els.sceneDialogShell.innerHTML = '';

    if (state.activeDrawer) {
      const content = getDrawerContent(state.activeDrawer, state.lang);
      els.drawerKicker.textContent = content.kicker;
      els.drawerTitle.textContent = content.title;
      els.drawerBody.innerHTML = content.html;
    } else {
      els.drawerKicker.textContent = '';
      els.drawerTitle.textContent = '';
      els.drawerBody.innerHTML = '';
    }
  }

  /* ==================== 统一事件委派 ==================== */
  document.addEventListener('click', (event) => {
    const modeBtn = event.target.closest('[data-set-mode]');
    if (modeBtn) {
      state.mode = modeBtn.dataset.setMode;
      document.querySelectorAll('[data-set-mode]').forEach((b) => b.classList.toggle('is-active', b.dataset.setMode === state.mode));
      els.html.dataset.mode = state.mode;
      return;
    }

    const langBtn = event.target.closest('[data-set-lang]');
    if (langBtn) {
      state.lang = langBtn.dataset.setLang;
      document.querySelectorAll('[data-set-lang]').forEach((b) => b.classList.toggle('is-active', b.dataset.setLang === state.lang));
      renderAll();
      return;
    }

    const megaBtn = event.target.closest('[data-mega]');
    if (megaBtn) {
      const id = megaBtn.dataset.mega;
      if (state.activeMega === id) closeMega();
      else openMega(id);
      return;
    }

    if (event.target.closest('[data-drawer-jump-devices]')) {
      closeDrawer(false);
      const devSec = document.getElementById('devices');
      devSec?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => document.querySelector('#devices [data-shelf].is-active')?.focus({ preventScroll: true }), 420);
      return;
    }

    if (event.target.closest('[data-drawer-jump-newsletter]')) {
      closeDrawer(false);
      const nlBar = document.querySelector('.newsletter-bar');
      nlBar?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => els.newsletterEmail?.focus({ preventScroll: true }), 420);
      return;
    }

    const drawerBtn = event.target.closest('[data-drawer]');
    if (drawerBtn) {
      openDrawer(drawerBtn.dataset.drawer, drawerBtn);
      return;
    }

    if (event.target.closest('[data-close-drawer]')) {
      closeDrawer();
      return;
    }

    if (event.target.closest('#mobile-toggle')) {
      if (els.mobileDrawer.hidden) openMobileDrawer();
      else closeMobileDrawer();
      return;
    }

    const closeMobileEl = event.target.closest('[data-close-mobile]');
    if (closeMobileEl) {
      closeMobileDrawer(closeMobileEl.tagName !== 'A');
      return;
    }

    const heroPetBtn = event.target.closest('[data-hero-pet]');
    if (heroPetBtn) {
      state.heroPet = heroPetBtn.dataset.heroPet;
      renderHeroWhisper();
      return;
    }

    /* 桌面场景展开卡 -> 联动第 3 屏手机样机 */
    const jumpAppBtn = event.target.closest('[data-jump-app-scene]');
    if (jumpAppBtn) {
      jumpFromSceneToApp(
        jumpAppBtn.dataset.jumpAppScene,
        jumpAppBtn.dataset.jumpAppPet,
        jumpAppBtn.dataset.jumpAppDepth,
        jumpAppBtn.dataset.jumpAppDiary === '1'
      );
      return;
    }

    /* 手机全屏场景 Dialog -> 关闭并联动第 3 屏手机样机 */
    const dialogJumpBtn = event.target.closest('[data-dialog-jump-scene]');
    if (dialogJumpBtn) {
      const scId = dialogJumpBtn.dataset.dialogJumpScene;
      const petId = dialogJumpBtn.dataset.dialogJumpPet;
      const depth = dialogJumpBtn.dataset.dialogJumpDepth;
      const openDiary = dialogJumpBtn.dataset.dialogJumpDiary === '1';
      closeSceneMobileDialog(false);
      jumpFromSceneToApp(scId, petId, depth, openDiary);
      return;
    }

    /* 从第 3 屏手机返回原照护场景 */
    if (event.target.closest('#app-jump-back')) {
      const targetId = state.linkedFromScene;
      state.linkedFromScene = null;
      syncAppJumpBanner();
      document.getElementById('scenarios')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (targetId) {
        const btn = els.sceneTrack?.querySelector(`.scene-toggle-btn[data-toggle-scene="${targetId}"]`);
        window.setTimeout(() => btn?.focus({ preventScroll: true }), 420);
      }
      return;
    }

    const sceneToggle = event.target.closest('[data-toggle-scene]');
    if (sceneToggle) {
      handleSceneActivate(sceneToggle.dataset.toggleScene, Number(sceneToggle.dataset.sceneIdx), sceneToggle);
      return;
    }

    const collapsedCard = event.target.closest('.scene-card:not(.is-expanded)');
    if (collapsedCard && !event.target.closest('button, a')) {
      const btn = collapsedCard.querySelector('.scene-toggle-btn');
      handleSceneActivate(collapsedCard.dataset.sceneId, Number(collapsedCard.dataset.sceneIdx), btn);
      return;
    }

    if (event.target.closest('#scene-prev-btn')) {
      stepSceneTrack(-1);
      return;
    }

    if (event.target.closest('#scene-next-btn')) {
      stepSceneTrack(1);
      return;
    }

    if (event.target.closest('[data-close-scene-dialog]')) {
      closeSceneMobileDialog(true);
      return;
    }

    const dialogStep = event.target.closest('[data-dialog-step]');
    if (dialogStep) {
      const stepVal = Number(dialogStep.dataset.dialogStep);
      const list = DATA.scenes[state.lang];
      const next = Math.max(0, Math.min(list.length - 1, (state.mobileSceneIdx ?? 0) + stepVal));
      state.mobileSceneIdx = next;
      renderMobileSceneDialog();
      scrollTrackToSlide(next, false);
      updateSceneSliderChrome();
      const sameDir = els.sceneDialogShell.querySelector(`[data-dialog-step="${stepVal}"]:not(:disabled)`);
      const otherDir = els.sceneDialogShell.querySelector(`[data-dialog-step="${-stepVal}"]:not(:disabled)`);
      (sameDir || otherDir || document.getElementById('scene-dialog-close'))?.focus();
      return;
    }

    const dialogDrawerBtn = event.target.closest('[data-dialog-drawer]');
    if (dialogDrawerBtn) {
      const targetDrawer = dialogDrawerBtn.dataset.dialogDrawer;
      const curIdx = state.mobileSceneIdx;
      const restoreBtn = curIdx !== null
        ? els.sceneTrack.querySelector(`.scene-toggle-btn[data-scene-idx="${curIdx}"]`)
        : null;
      closeSceneMobileDialog(false);
      openDrawer(targetDrawer, restoreBtn);
      return;
    }

    const appPetBtn = event.target.closest('[data-app-pet]');
    if (appPetBtn) {
      state.appPet = appPetBtn.dataset.appPet;
      state.diaryOpen = false;
      state.activeClipIdx = null;
      renderAppExperience();
      return;
    }

    const depthBtn = event.target.closest('[data-depth]');
    if (depthBtn) {
      state.appDepth = depthBtn.dataset.depth;
      renderAppExperience();
      return;
    }

    if (event.target.closest('[data-toggle-diary]')) {
      state.diaryOpen = !state.diaryOpen;
      if (!state.diaryOpen) state.activeClipIdx = null;
      renderAppExperience();
      document.querySelector('[data-toggle-diary]')?.focus();
      return;
    }

    const clipBtn = event.target.closest('[data-diary-clip]');
    if (clipBtn) {
      const idx = Number(clipBtn.dataset.diaryClip);
      state.activeClipIdx = state.activeClipIdx === idx ? null : idx;
      renderAppExperience();
      document.querySelector(`[data-diary-clip="${idx}"]`)?.focus();
      return;
    }

    if (event.target.closest('#pv-shutter-toggle')) {
      state.privacyShuttered = !state.privacyShuttered;
      syncPrivacyShutterUI();
      return;
    }

    const shelfBtn = event.target.closest('[data-shelf]');
    if (shelfBtn) {
      state.shelf = shelfBtn.dataset.shelf;
      renderHardware();
      return;
    }

    const donutOpenBtn = event.target.closest('[data-open-donut-pack]');
    if (donutOpenBtn) {
      const targetPack = donutOpenBtn.dataset.openDonutPack;
      if (targetPack && DONUT_PREORDER_CONFIG.packs[state.lang][targetPack]) {
        state.donutPack = targetPack;
        renderHardware();
      }
      openDrawer('pdp-donut', donutOpenBtn);
      return;
    }

    const dialogDonutBtn = event.target.closest('[data-dialog-donut-pack]');
    if (dialogDonutBtn) {
      const targetPack = dialogDonutBtn.dataset.dialogDonutPack;
      const curIdx = state.mobileSceneIdx;
      const restoreBtn = curIdx !== null
        ? els.sceneTrack.querySelector(`.scene-toggle-btn[data-scene-idx="${curIdx}"]`)
        : null;
      if (targetPack && DONUT_PREORDER_CONFIG.packs[state.lang][targetPack]) {
        state.donutPack = targetPack;
        renderHardware();
      }
      closeSceneMobileDialog(false);
      openDrawer('pdp-donut', restoreBtn);
      return;
    }

    const drawerDonutPackBtn = event.target.closest('[data-drawer-donut-pack]');
    if (drawerDonutPackBtn) {
      const targetPack = drawerDonutPackBtn.dataset.drawerDonutPack;
      if (targetPack && DONUT_PREORDER_CONFIG.packs[state.lang][targetPack]) {
        const draftEl = document.getElementById('donut-preorder-email');
        if (draftEl) state.donutPreorderDraftEmail = draftEl.value;
        state.donutPack = targetPack;
        renderHardware();
        if (state.activeDrawer === 'pdp-donut') {
          const content = getDrawerContent('pdp-donut', state.lang);
          els.drawerKicker.textContent = content.kicker;
          els.drawerTitle.textContent = content.title;
          els.drawerBody.innerHTML = content.html;
          els.drawerBody.querySelector(`[data-drawer-donut-pack="${targetPack}"]`)?.focus();
        }
      }
      return;
    }

    const donutPackBtn = event.target.closest('[data-donut-pack]');
    if (donutPackBtn) {
      const targetPack = donutPackBtn.dataset.donutPack;
      if (targetPack && DONUT_PREORDER_CONFIG.packs[state.lang][targetPack]) {
        state.donutPack = targetPack;
        renderHardware();
        els.hwGrid?.querySelector(`[data-donut-pack="${state.donutPack}"]`)?.focus();
      }
      return;
    }

    const litterBtn = event.target.closest('[data-litter-model]');
    if (litterBtn) {
      state.litterModel = litterBtn.dataset.litterModel;
      renderHardware();
      els.hwGrid?.querySelector(`[data-litter-model="${state.litterModel}"]`)?.focus();
      return;
    }

    if (!event.target.closest('.site-header')) {
      closeMega();
    }
    if (event.target.closest('.mega-panel a[href^="#"]')) {
      closeMega();
    }
  });

  function trapFocusInContainer(container, event) {
    if (!container) return;
    const focusables = Array.from(
      container.querySelectorAll('button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')
    ).filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && (document.activeElement === first || !container.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !container.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  }

  document.addEventListener('keydown', (event) => {
    /* 统一三类模态层（蓝图抽屉 / 移动场景全屏 Dialog / 移动汉堡菜单）Tab 与 Shift+Tab 焦点闭环 */
    if (event.key === 'Tab') {
      if (!els.sideDrawer.hidden) {
        trapFocusInContainer(els.sideDrawer.querySelector('.drawer-panel'), event);
        return;
      }
      if (!els.sceneMobileDialog.hidden) {
        trapFocusInContainer(els.sceneMobileDialog, event);
        return;
      }
      if (!els.mobileDrawer.hidden) {
        trapFocusInContainer(document.getElementById('mobile-sheet'), event);
        return;
      }
    }

    if (event.key === 'Escape') {
      if (!els.sideDrawer.hidden) closeDrawer();
      else if (!els.sceneMobileDialog.hidden) closeSceneMobileDialog(true);
      else if (!els.mobileDrawer.hidden) closeMobileDrawer(true);
      else if (!els.megaPanel.hidden) closeMega(true);
      else if (state.expandedSceneId) {
        const closingId = state.expandedSceneId;
        const closingCard = els.sceneTrack?.querySelector(`.scene-card[data-scene-id="${closingId}"]`);
        const closingIdx = closingCard ? Number(closingCard.dataset.sceneIdx) : -1;
        const focusWasInside = Boolean(closingCard && closingCard.contains(document.activeElement));
        state.expandedSceneId = null;
        syncSceneExpandedClasses();
        const ensureHorizontalVisible = () => {
          if (!els.sceneTrack || !closingCard) return;
          const toggleBtn = closingCard.querySelector('.scene-toggle-btn');
          if (closingIdx >= 0) {
            const btnRect = (toggleBtn || closingCard).getBoundingClientRect();
            if (btnRect.right > window.innerWidth - 16 || btnRect.left < 16) {
              scrollTrackToSlide(closingIdx, false);
            }
          }
          if (toggleBtn) {
            const btnRect2 = toggleBtn.getBoundingClientRect();
            if (btnRect2.right > window.innerWidth - 16) {
              els.sceneTrack.scrollLeft += (btnRect2.right - (window.innerWidth - 24));
            } else if (btnRect2.left < 16) {
              els.sceneTrack.scrollLeft += (btnRect2.left - 24);
            }
          }
          updateSceneSliderChrome();
        };
        if (focusWasInside) {
          const toggleBtn = closingCard.querySelector('.scene-toggle-btn');
          if (toggleBtn) {
            toggleBtn.focus({ preventScroll: true });
            /* 打断 Tab 聚焦遗留的 smooth 滚动动画，并同步校准横向与纵向可视区域 */
            window.scrollTo({ top: window.scrollY, behavior: 'instant' });
            const ensureVisible = () => {
              ensureHorizontalVisible();
              const headerH = document.getElementById('site-header')?.getBoundingClientRect().bottom || 72;
              const btnRect = toggleBtn.getBoundingClientRect();
              if (btnRect.top < headerH + 16) {
                window.scrollBy({ top: btnRect.top - (headerH + 20), behavior: 'instant' });
              } else if (btnRect.bottom > window.innerHeight - 16) {
                window.scrollBy({ top: btnRect.bottom - (window.innerHeight - 20), behavior: 'instant' });
              }
            };
            ensureVisible();
            window.requestAnimationFrame(ensureVisible);
            window.setTimeout(ensureVisible, 540);
          }
        }
        window.setTimeout(() => {
          ensureHorizontalVisible();
          updateSceneSliderChrome();
        }, 560);
      }
    }
  });

  if (els.sceneTrack) {
    let scrollRaf = 0;
    els.sceneTrack.addEventListener('scroll', () => {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        updateSceneSliderChrome();
      });
    }, { passive: true });
  }

  window.addEventListener('resize', () => {
    if (isMobileSceneViewport() && state.expandedSceneId) {
      state.expandedSceneId = null;
      syncSceneExpandedClasses();
    } else if (!isMobileSceneViewport() && state.mobileSceneIdx !== null) {
      closeSceneMobileDialog(false);
    }
    const hasExpanded = !isMobileSceneViewport() && Boolean(state.expandedSceneId);
    if (els.sceneTrack) els.sceneTrack.classList.toggle('has-expanded', hasExpanded);
    updateSceneSliderChrome();
  });

  window.matchMedia('(max-width: 920px)').addEventListener('change', () => {
    closeMega();
    closeMobileDrawer();
  });

  function isValidNewsletterEmail(raw) {
    if (!raw || raw.length > 254) return false;
    const parts = raw.split('@');
    if (parts.length !== 2) return false;
    const [local, domain] = parts;
    if (!local || local.length > 64 || local.startsWith('.') || local.endsWith('.') || local.includes('..')) return false;
    if (!/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local)) return false;
    const labels = domain.split('.');
    if (labels.length < 2) return false;
    const labelRe = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/;
    if (!labels.every((lb) => lb.length >= 1 && lb.length <= 63 && labelRe.test(lb))) return false;
    return /^[A-Za-z]{2,}$/.test(labels[labels.length - 1]);
  }

  document.addEventListener('input', (event) => {
    if (event.target && event.target.id === 'donut-preorder-email') {
      state.donutPreorderDraftEmail = event.target.value;
    }
  });

  document.addEventListener('change', (event) => {
    if (event.target && event.target.id === 'donut-owner-checkbox') {
      state.donutPreorderOwner = Boolean(event.target.checked);
    }
  });

  document.addEventListener('submit', (event) => {
    if (!event.target || event.target.id !== 'donut-preorder-form') return;
    event.preventDefault();
    const inputEl = document.getElementById('donut-preorder-email');
    const raw = (inputEl?.value || '').trim();
    state.donutPreorderDraftEmail = raw;
    if (!isValidNewsletterEmail(raw)) {
      state.donutPreorderState = { type: 'err' };
      const content = getDrawerContent('pdp-donut', state.lang);
      els.drawerBody.innerHTML = content.html;
      const nextInput = document.getElementById('donut-preorder-email');
      if (nextInput) {
        nextInput.focus();
      }
      return;
    }
    state.donutPreorderState = {
      type: 'ok',
      email: raw,
      pack: state.donutPack,
      isOwner: state.donutPreorderOwner,
    };
    state.donutPreorderDraftEmail = '';
    state.newsletterState = { type: 'ok', email: raw, pack: state.donutPack };
    syncNewsletterUI();
    const content = getDrawerContent('pdp-donut', state.lang);
    els.drawerBody.innerHTML = content.html;
    els.drawerBody.querySelector('#donut-preorder-form button[type="submit"]')?.focus();
  });

  if (els.newsletterForm) {
    els.newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const raw = (els.newsletterEmail?.value || '').trim();
      if (!isValidNewsletterEmail(raw)) {
        state.newsletterState = { type: 'err' };
        syncNewsletterUI();
        els.newsletterEmail?.focus();
        return;
      }
      state.newsletterState = { type: 'ok', email: raw, pack: state.donutPack };
      state.donutPreorderState = {
        type: 'ok',
        email: raw,
        pack: state.donutPack,
        isOwner: state.donutPreorderOwner,
      };
      if (els.newsletterEmail) els.newsletterEmail.value = '';
      syncNewsletterUI();
      if (state.activeDrawer === 'pdp-donut') {
        const content = getDrawerContent('pdp-donut', state.lang);
        els.drawerBody.innerHTML = content.html;
      }
    });
  }

  /* 暴露 DonutAI 状态真源与重渲染钩子，便于切换 preorder/instock 或发货窗后一键热生效 */
  window.DONUT_PREORDER_CONFIG = DONUT_PREORDER_CONFIG;
  window.HHOLOVE_RERENDER = renderAll;

  /* 首次渲染 */
  renderAll();
})();
