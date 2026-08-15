const copy = {
  zh: {
    openApp: "进入应用", eyebrow: "CFA LEVEL I · STUDY LAB", headline: "把知识变成<br><em>长期记忆。</em>",
    lede: "公式、定义、例题、三语术语、笔记、金融计算器与策略游戏，集中在一个可随时学习的空间。",
    start: "开始学习 <span>↗</span>", play: "进入金融游戏 <span>→</span>", account: "使用独立邮箱账户登录；收藏、错题、笔记和进度按账户保存。",
    today: "今日重点", memoryCard: "记忆卡", formulaTitle: "单笔现金流终值", definition: "定义 · 例子 · 练习",
    topics: "大学科", languages: "种语言", workspace: "个学习空间", system: "THE SYSTEM", featuresTitle: "从记忆到实战",
    featuresIntro: "不是简单的公式列表，而是一套覆盖学习、练习、复盘与应用的工作流。",
    f1Title: "公式与三语术语", f1Body: "按章节查找公式、定义、解释和例子，在中文、日文与英文之间随时切换。",
    f2Title: "分章节题库", f2Body: "练习、错题记录与收藏联动，让薄弱知识点可以反复复习。",
    f3Title: "笔记与学习日历", f3Body: "为公式和题目添加文字或手写笔记，并在日历中安排自己的学习节奏。",
    f4Title: "金融经理模拟", f4Body: "通过市场变化和随机事件训练资产配置、风险管理与决策能力。",
    ready: "READY WHEN YOU ARE", ctaTitle: "下一次复习，从这里开始。", openFull: "打开完整学习系统 <span>↗</span>",
    disclaimer: "独立教育项目，与 CFA Institute 无隶属或认可关系。CFA® 是 CFA Institute 的注册商标。"
  },
  ja: {
    openApp: "アプリを開く", eyebrow: "CFA LEVEL I · STUDY LAB", headline: "知識を<br><em>長期記憶へ。</em>",
    lede: "公式、定義、例題、3言語の用語、ノート、金融電卓と戦略ゲームを、いつでも学べる一つの空間に。",
    start: "学習を始める <span>↗</span>", play: "金融ゲームへ <span>→</span>", account: "メールアカウントでログインし、お気に入り、間違い、ノート、進捗を保存します。",
    today: "今日のフォーカス", memoryCard: "メモリーカード", formulaTitle: "単一キャッシュフローの将来価値", definition: "定義 · 例 · 練習",
    topics: "科目", languages: "言語", workspace: "学習空間", system: "THE SYSTEM", featuresTitle: "記憶から実践へ",
    featuresIntro: "単なる公式集ではなく、学習・練習・復習・応用をつなぐワークフローです。",
    f1Title: "公式と3言語の用語", f1Body: "章ごとの公式、定義、解説、例を、中国語・日本語・英語で切り替えられます。",
    f2Title: "章別問題バンク", f2Body: "練習、間違い記録、お気に入りを連携し、弱点を繰り返し復習します。",
    f3Title: "ノートと学習カレンダー", f3Body: "公式や問題にテキスト・手書きノートを加え、自分の学習ペースを計画できます。",
    f4Title: "ファンドマネージャー・シミュレーション", f4Body: "市場変動とランダムイベントを通して、資産配分、リスク管理、意思決定を鍛えます。",
    ready: "READY WHEN YOU ARE", ctaTitle: "次の復習は、ここから。", openFull: "学習システムを開く <span>↗</span>",
    disclaimer: "独立した教育プロジェクトであり、CFA Institute との提携・承認関係はありません。CFA® は CFA Institute の登録商標です。"
  },
  en: {
    openApp: "Open app", eyebrow: "CFA LEVEL I · STUDY LAB", headline: "Turn knowledge into<br><em>lasting memory.</em>",
    lede: "Formulas, definitions, examples, trilingual terms, notes, a financial calculator and a strategy game—inside one study space. Any time, anywhere.",
    start: "Start studying <span>↗</span>", play: "Play the finance game <span>→</span>", account: "Sign in with email; collections, mistakes, notes and progress are saved to your account.",
    today: "Today’s focus", memoryCard: "Memory card", formulaTitle: "Future Value of a Single Cash Flow", definition: "Definition · Example · Practice",
    topics: "topics", languages: "languages", workspace: "study space", system: "THE SYSTEM", featuresTitle: "From recall to decisions",
    featuresIntro: "More than a formula list: a connected workflow for learning, practice, review and application.",
    f1Title: "Formulas & trilingual terms", f1Body: "Find formulas, definitions, explanations and examples by chapter, with instant Chinese, Japanese and English switching.",
    f2Title: "Chapter practice bank", f2Body: "Practice, mistakes and collections work together so weak concepts stay in your review loop.",
    f3Title: "Notes & study calendar", f3Body: "Add typed or handwritten notes to formulas and questions, then plan your study rhythm on the calendar.",
    f4Title: "Fund manager simulation", f4Body: "Train allocation, risk management and decision-making through market shifts and random events.",
    ready: "READY WHEN YOU ARE", ctaTitle: "Your next review starts here.", openFull: "Open the full study system <span>↗</span>",
    disclaimer: "An independent educational project, not affiliated with or endorsed by CFA Institute. CFA® is a registered trademark of CFA Institute."
  }
};

function setLanguage(lang) {
  document.documentElement.lang = lang === "zh" ? "zh-CN" : lang === "ja" ? "ja" : "en";
  document.querySelectorAll("[data-copy]").forEach((node) => {
    const value = copy[lang][node.dataset.copy];
    if (value) node.innerHTML = value;
  });
  document.querySelectorAll(".lang").forEach((button) => button.classList.toggle("active", button.dataset.lang === lang));
  localStorage.setItem("formulaOneLanguage", lang);
}

document.querySelectorAll(".lang").forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.lang)));
document.getElementById("year").textContent = new Date().getFullYear();
setLanguage(localStorage.getItem("formulaOneLanguage") || "zh");
