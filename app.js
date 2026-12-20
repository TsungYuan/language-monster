/**
 * 《語言怪物 — 台法語言挑戰賽》Public Promo Landing Page Interactivity
 * - Complete ZH / FR bilingual switching
 * - 3 spoiler-free interactive teaser challenges + progress tracker
 * - Subtle optional Web Audio chimes
 * - Copy share link button + toast feedback
 */
(function () {
  "use strict";

  const I18N = {
    zh: {
      navBrand: "語言怪物",
      navRounds: "兩大關卡",
      navTeaser: "搶先試玩",
      navHighlights: "現場亮點",
      motionOn: "動態",
      motionOff: "靜態",
      heroTitle: "台語、台式英文、文化直覺——誰才是真正的語言怪物？",
      heroDesc: "一場把台灣街頭諧音梗、道地台語與影劇神直譯搬上大螢幕的雙語綜藝對決。台法隊伍正面交鋒，笑點與冷知識滿滿！",
      heroCtaPrimary: "立即試玩體驗題 ↓",
      heroCtaSecondary: "搶先看兩大關卡",
      metricRounds: "主題關卡",
      metricChallenges: "道現場挑戰",
      metricDuel: "台法文化對決",
      roundsEyebrow: "TWO ROUNDS · 100% 零暴雷",
      roundsTitle: "兩大主題關卡搶先看",
      roundsDesc: "正式題庫全程保密到開場那一刻！先看看這場語言生存戰會怎麼考驗大家。",
      r1Count: "11 道關卡",
      r1Title: "挖洗逮丸郎",
      r1Desc: "身為專業逮丸郎，不會講台語，也要聽得懂台語吧！從動物名詞到經典影音，層層考驗生活直覺。",
      r1p1Name: "台語腦力選擇題",
      r1p1Desc: "漢字＋台羅拼音四選一",
      r1p2Name: "生活俚語簡答題",
      r1p2Desc: "無選項提示，憑直覺搶答",
      r1p3Name: "經典影音聽力戰",
      r1p3Desc: "對嘴、美食聽寫與歌詞翻牌",
      r2Count: "11 道關卡",
      r2Title: "譯英我最行",
      r2Desc: "英文是世界通用語言，但台灣人的創意超越了英文！神級諧音招牌與超直白影劇片名等你破解。",
      r2p1Name: "街頭招牌台式英文",
      r2p1Desc: "拉開遮罩揭曉台灣神翻譯",
      r2p2Name: "神直譯影劇猜片名",
      r2p2Desc: "3D 翻牌解鎖海報與正式片名",
      teaserEyebrow: "WARM-UP · INTERACTIVE TEASER",
      teaserTitle: "不暴雷・搶先試玩",
      teaserDesc: "三種現場互動機關縮小版體驗，現在就點點看你的語感有多強！",
      teaserNote: "✓ 體驗示範題與現場正式題庫完全獨立，放心試玩不破梗！",
      statusTodo: "尚未體驗",
      statusDone: "✓ 已體驗",
      d1Kicker: "DEMO 01 · 台語暖身選擇題",
      d1Prompt: "在台灣與台語裡，「土豆（thôo-tāu）」指的是哪一種食物？",
      d1Opt0: "馬鈴薯",
      d1Opt1: "花生",
      d1Opt2: "芋頭",
      d1Opt3: "地瓜",
      d1Explain: "在台語裡「土豆（thôo-tāu）」百分之百是指「花生」，不是馬鈴薯喔！",
      d2Kicker: "DEMO 02 · 招牌台式英文互動遮罩",
      d2Prompt: "台灣小吃攤名物「黑白切」，猜猜看菜單上的神翻譯英文是什麼？",
      d2Stall: "古早味切仔麵 · 小菜菜單",
      d2HintBtn: "💡 首字母提示",
      d2HintHide: "隱藏提示",
      d2RevealBtn: "拉開遮罩揭曉",
      d2HideBtn: "重新蓋上遮罩",
      d2Explain: "「黑白切（oo-pe̍h-tshiat）」原意是台語「隨便切」，跟顏色無關，卻常被神直譯成 Black & White Cut！",
      d3Kicker: "DEMO 03 · 影劇神直譯 3D 翻牌",
      d3Prompt: "根據這個超直白中文翻譯，猜出台灣耳熟能詳的正式片名：",
      d3Literal: "「又快又生氣」",
      d3EnBtn: "看英文原名",
      d3EnHide: "隱藏英文原名",
      d3FlipBtn: "翻牌揭曉片名",
      d3UnflipBtn: "翻回背面",
      d3TapHint: "點擊翻牌揭曉",
      d3Caption: "《玩命關頭》",
      d3Explain: "直譯是「又快又生氣」，但台灣正式片名《玩命關頭》瞬間熱血十倍，這就是翻譯的魅力！",
      explainTag: "解析",
      summaryTitle: "🎉 暖身完成！已準備好迎戰現場正式題庫",
      summaryDesc: "你已經體驗完三種核心關卡機關！現場還有 22 道全新題目、倒數計時音效與台法隊伍即時記分板等著你。",
      shareBtn: "複製活動分享連結",
      copiedToast: "已複製活動連結！快傳給朋友一起暖身吧 🎉",
      copyFailToast: "請手動複製網址列連結",
      hlEyebrow: "WHY IT'S FUN",
      hlTitle: "現場體驗三大亮點",
      hl1Title: "雙語友善，台法都能玩",
      hl1Desc: "內建中／法雙語即時切換與台羅拼音標註，無論母語是中文、台語還是法文，都能一起笑到最後。",
      hl2Title: "綜藝節目級互動機關",
      hl2Desc: "動態多語代碼雨、拉開式招牌遮罩、3D 翻牌海報、逐字歌詞翻牌、倒數急促音效與冠軍彩帶全套上陣。",
      hl3Title: "零門檻、笑點密集",
      hl3Desc: "不用背艱深字典！靠生活記憶、諧音聯想與團隊腦力激盪，每一題揭曉都有「原來如此！」的驚喜。",
      footerNote: "本頁僅提供活動簡介與獨立暖身示範題，正式 22 道比賽題庫將於活動現場揭曉。",
      correctMark: "✓ 正確",
      wrongMark: "✗ 再猜猜"
    },
    fr: {
      navBrand: "Language Monster",
      navRounds: "2 Manches",
      navTeaser: "Aperçu jouable",
      navHighlights: "Points forts",
      motionOn: "Animé",
      motionOff: "Fixe",
      heroTitle: "Taïwanais, Chinglish, instinct culturel — qui sera le vrai monstre des langues ?",
      heroDesc: "Un jeu télé bilingue en direct qui met à l'honneur les jeux de mots taïwanais, le dialecte hokkien et les traductions improbables. Taïwan contre France, fous rires garantis !",
      heroCtaPrimary: "Essayer la démo sans spoiler ↓",
      heroCtaSecondary: "Découvrir les 2 manches",
      metricRounds: "Manches thématiques",
      metricChallenges: "Défis en direct",
      metricDuel: "Duel Taïwan–France",
      roundsEyebrow: "DEUX MANCHES · 0 % SPOILER",
      roundsTitle: "Aperçu des deux manches",
      roundsDesc: "Les vraies questions restent secrètes jusqu'au jour J ! Voici comment les équipes seront mises à l'épreuve.",
      r1Count: "11 défis",
      r1Title: "挖洗逮丸郎",
      r1Desc: "Être un vrai Taïwanais, c'est comprendre le taïwanais… même sans le parler couramment !",
      r1p1Name: "QCM Taïwanais",
      r1p1Desc: "Caractères + romanisation Tâi-lô",
      r1p2Name: "Questions ouvertes",
      r1p2Desc: "Sans choix multiples, à l'instinct",
      r1p3Name: "Défis vidéo & audio",
      r1p3Desc: "Play-back, street-food et paroles",
      r2Count: "11 défis",
      r2Title: "譯英我最行",
      r2Desc: "L'anglais est universel, mais la créativité taïwanaise va bien au-delà ! Enseignes hilarantes et titres littéraux au programme.",
      r2p1Name: "Enseignes en Chinglish",
      r2p1Desc: "Ouvrez le volet pour révéler la perle",
      r2p2Name: "Titres de films littéraux",
      r2p2Desc: "Retournez la carte 3D pour l'affiche",
      teaserEyebrow: "ÉCHAUFFEMENT · SANS SPOILER",
      teaserTitle: "Testez 3 défis d'échauffement",
      teaserDesc: "Découvrez en avant-première les mécaniques du jeu avec ces questions exclusives.",
      teaserNote: "✓ Ces 3 démos sont totalement indépendantes des 22 vraies questions du live !",
      statusTodo: "À essayer",
      statusDone: "✓ Terminé",
      d1Kicker: "DÉMO 01 · QCM TAÏWANAIS",
      d1Prompt: "En taïwanais, quel aliment désigne « thôo-tāu » (土豆) ?",
      d1Opt0: "Pomme de terre",
      d1Opt1: "Cacahuète",
      d1Opt2: "Taro",
      d1Opt3: "Patate douce",
      d1Explain: "En taïwanais, « thôo-tāu » veut toujours dire « cacahuète » (et non pomme de terre comme en mandarin de Chine continentale) !",
      d2Kicker: "DÉMO 02 · ENSEIGNE EN CHINGLISH",
      d2Prompt: "Comment les menus taïwanais traduisent-ils parfois le plat « 黑白切 » (un assortiment coupé à la volée) ?",
      d2Stall: "Échoppe de nouilles · Menu",
      d2HintBtn: "💡 Indice lettres",
      d2HintHide: "Masquer l'indice",
      d2RevealBtn: "Ouvrir le volet",
      d2HideBtn: "Refermer le volet",
      d2Explain: "En taïwanais, « oo-pe̍h-tshiat » veut dire « coupé n'importe comment », sans rapport avec les couleurs… d'où la traduction légendaire Black & White Cut !",
      d3Kicker: "DÉMO 03 · TITRE DE FILM EN 3D",
      d3Prompt: "Devinez le célèbre titre français / taïwanais derrière cette traduction littérale :",
      d3Literal: "« Rapide et en colère »",
      d3EnBtn: "Voir le titre anglais",
      d3EnHide: "Masquer le titre anglais",
      d3FlipBtn: "Retourner la carte",
      d3UnflipBtn: "Remettre face cachée",
      d3TapHint: "Cliquez pour retourner",
      d3Caption: "Fast & Furious (玩命關頭)",
      d3Explain: "En taïwanais, ce classique s'intitule « 玩命關頭 » (Au seuil de la mort), bien plus dramatique que la traduction littérale !",
      explainTag: "Explication",
      summaryTitle: "🎉 Échauffement terminé ! Vous êtes prêt·e pour le live",
      summaryDesc: "Vous avez testé les trois mécaniques du show ! 22 défis inédits, chrono sonore et tableau des scores vous attendent sur place.",
      shareBtn: "Copier le lien de partage",
      copiedToast: "Lien copié ! Partagez-le à vos ami·es 🎉",
      copyFailToast: "Copiez manuellement l'URL de la barre d'adresse",
      hlEyebrow: "POURQUOI ON ADORE",
      hlTitle: "Les 3 points forts du show",
      hl1Title: "Bilingue & inclusif",
      hl1Desc: "Bascule chinois / français instantanée et romanisation taïwanaise pour que tout le monde participe.",
      hl2Title: "Ambiance plateau télé",
      hl2Desc: "Pluie de caractères animée, volets à glisser, cartes 3D, chrono haletant et confettis pour le grand final.",
      hl3Title: "Fun immédiat, sans révision",
      hl3Desc: "Inutile de réviser le dictionnaire : culture pop, jeux de mots et esprit d'équipe font toute la différence.",
      footerNote: "Cette page présente le concept et 3 démos exclusives. Les 22 vraies questions seront révélées le jour de l'événement.",
      correctMark: "✓ Correct",
      wrongMark: "✗ Presque"
    }
  };

  // ---------- Subtle Web Audio Chime ----------
  let audioCtx = null;
  function playTone(freq, dur, gainVal = 0.06, delay = 0, type = "sine") {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      const now = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const env = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(gainVal, now + 0.01);
      env.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(env);
      env.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (e) {}
  }

  // ---------- State ----------
  const state = {
    lang: "zh",
    d1Choice: null,
    d2Hint: false,
    d2Open: false,
    d3En: false,
    d3Flipped: false,
    done: { 1: false, 2: false, 3: false }
  };

  const matrix = new window.MatrixRain(document.getElementById("matrix-canvas"));

  // ---------- DOM Refs ----------
  const btnLang = document.getElementById("btn-lang");
  const btnMotion = document.getElementById("btn-motion");
  const progressLabel = document.getElementById("progress-label");
  const progressFill = document.getElementById("progress-fill");
  const progressTrack = progressFill.parentElement;
  const teaserSummary = document.getElementById("teaser-summary");
  const toastEl = document.getElementById("toast");

  function t(key) {
    return I18N[state.lang][key] || I18N.zh[key] || key;
  }

  function applyI18n() {
    document.documentElement.lang = state.lang === "fr" ? "fr" : "zh-Hant";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      el.textContent = t(k);
    });
    btnLang.textContent = state.lang === "zh" ? "FR" : "中文";
    btnLang.classList.toggle("is-active", state.lang === "fr");
    btnMotion.textContent = matrix.enabled ? t("motionOn") : t("motionOff");

    // Refresh dynamic button labels
    document.getElementById("btn-d2-hint").textContent = state.d2Hint ? t("d2HintHide") : t("d2HintBtn");
    document.getElementById("btn-d2-reveal").textContent = state.d2Open ? t("d2HideBtn") : t("d2RevealBtn");
    document.getElementById("btn-d3-en").textContent = state.d3En ? t("d3EnHide") : t("d3EnBtn");
    document.getElementById("btn-d3-flip").textContent = state.d3Flipped ? t("d3UnflipBtn") : t("d3FlipBtn");

    [1, 2, 3].forEach((n) => {
      const st = document.getElementById(`status-${n}`);
      if (st) st.textContent = state.done[n] ? t("statusDone") : t("statusTodo");
    });

    if (state.d1Choice !== null) {
      renderDemo1Marks();
    }
  }

  function markDone(n) {
    if (!state.done[n]) {
      state.done[n] = true;
      document.getElementById(`demo-${n}`).classList.add("is-done");
      document.getElementById(`status-${n}`).textContent = t("statusDone");
      updateProgress();
    }
  }

  function updateProgress() {
    const count = (state.done[1] ? 1 : 0) + (state.done[2] ? 1 : 0) + (state.done[3] ? 1 : 0);
    progressLabel.textContent = `${count} / 3`;
    progressFill.style.width = `${Math.round((count / 3) * 100)}%`;
    progressTrack.setAttribute("aria-valuenow", String(count));
    if (count === 3) {
      teaserSummary.classList.remove("is-hidden");
      playTone(523.25, 0.16, 0.07, 0, "triangle");
      playTone(659.25, 0.16, 0.07, 0.1, "triangle");
      playTone(783.99, 0.34, 0.08, 0.2, "sine");
    }
  }

  // ---------- Toast ----------
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2600);
  }

  function copyShareLink() {
    const url = window.location.href.split("#")[0];
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(url)
        .then(() => {
          playTone(784, 0.12, 0.05);
          showToast(t("copiedToast"));
        })
        .catch(() => fallbackCopy(url));
    } else {
      fallbackCopy(url);
    }
  }

  function fallbackCopy(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(t("copiedToast"));
    } catch (e) {
      showToast(t("copyFailToast"));
    }
  }

  // ---------- Demo 1: MCQ ----------
  const CORRECT_D1 = 1;
  const mcqBtns = document.querySelectorAll("#demo-mcq-grid .mcq-opt");

  function renderDemo1Marks() {
    mcqBtns.forEach((btn, idx) => {
      const mark = btn.querySelector(".mcq-mark");
      btn.classList.remove("is-correct", "is-wrong", "is-dimmed");
      if (idx === CORRECT_D1) {
        btn.classList.add("is-correct");
        mark.textContent = t("correctMark");
      } else if (idx === state.d1Choice) {
        btn.classList.add("is-wrong");
        mark.textContent = t("wrongMark");
      } else {
        btn.classList.add("is-dimmed");
        mark.textContent = "";
      }
    });
  }

  mcqBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.d1Choice !== null) return;
      state.d1Choice = Number(btn.dataset.idx);
      renderDemo1Marks();
      mcqBtns.forEach((b) => (b.disabled = true));
      document.getElementById("explain-1").classList.remove("is-hidden");
      if (state.d1Choice === CORRECT_D1) {
        playTone(587.33, 0.14, 0.08, 0, "triangle");
        playTone(880, 0.3, 0.08, 0.09, "sine");
      } else {
        playTone(300, 0.16, 0.06, 0, "triangle");
        playTone(440, 0.24, 0.06, 0.12, "sine");
      }
      markDone(1);
    });
  });

  // ---------- Demo 2: Signboard Shutter Mask ----------
  const demo2Mask = document.getElementById("demo2-mask");
  const btnD2Hint = document.getElementById("btn-d2-hint");
  const btnD2Reveal = document.getElementById("btn-d2-reveal");
  const hint2 = document.getElementById("hint-2");
  const explain2 = document.getElementById("explain-2");

  function setDemo2Open(open) {
    state.d2Open = open;
    demo2Mask.classList.toggle("is-open", open);
    btnD2Reveal.textContent = open ? t("d2HideBtn") : t("d2RevealBtn");
    explain2.classList.toggle("is-hidden", !open);
    if (open) {
      hint2.classList.add("is-hidden");
      playTone(440, 0.1, 0.06, 0, "triangle");
      playTone(659.25, 0.24, 0.07, 0.08, "sine");
      markDone(2);
    }
  }

  btnD2Hint.addEventListener("click", () => {
    state.d2Hint = !state.d2Hint;
    btnD2Hint.textContent = state.d2Hint ? t("d2HintHide") : t("d2HintBtn");
    if (!state.d2Open) hint2.classList.toggle("is-hidden", !state.d2Hint);
    playTone(523.25, 0.12, 0.05);
  });

  demo2Mask.addEventListener("click", () => setDemo2Open(true));
  btnD2Reveal.addEventListener("click", () => setDemo2Open(!state.d2Open));

  // ---------- Demo 3: Movie 3D Flip ----------
  const d3Card = document.getElementById("d3-card");
  const d3EnBox = document.getElementById("d3-en-box");
  const btnD3En = document.getElementById("btn-d3-en");
  const btnD3Flip = document.getElementById("btn-d3-flip");
  const explain3 = document.getElementById("explain-3");

  function setDemo3Flip(flipped) {
    state.d3Flipped = flipped;
    d3Card.classList.toggle("is-flipped", flipped);
    btnD3Flip.textContent = flipped ? t("d3UnflipBtn") : t("d3FlipBtn");
    explain3.classList.toggle("is-hidden", !flipped);
    if (flipped) {
      state.d3En = true;
      d3EnBox.classList.remove("is-hidden");
      btnD3En.textContent = t("d3EnHide");
      playTone(280, 0.1, 0.05, 0, "sine");
      playTone(587.33, 0.22, 0.07, 0.08, "triangle");
      playTone(880, 0.28, 0.06, 0.16, "sine");
      markDone(3);
    }
  }

  btnD3En.addEventListener("click", () => {
    state.d3En = !state.d3En;
    d3EnBox.classList.toggle("is-hidden", !state.d3En);
    btnD3En.textContent = state.d3En ? t("d3EnHide") : t("d3EnBtn");
    playTone(493.88, 0.12, 0.05);
  });

  btnD3Flip.addEventListener("click", () => setDemo3Flip(!state.d3Flipped));
  d3Card.addEventListener("click", () => setDemo3Flip(!state.d3Flipped));
  d3Card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setDemo3Flip(!state.d3Flipped);
    }
  });

  // ---------- Global Controls ----------
  btnLang.addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "fr" : "zh";
    applyI18n();
  });

  btnMotion.addEventListener("click", () => {
    const next = !matrix.enabled;
    matrix.setEnabled(next);
    btnMotion.classList.toggle("is-active", next);
    btnMotion.textContent = next ? t("motionOn") : t("motionOff");
  });

  document.getElementById("btn-share-summary").addEventListener("click", copyShareLink);
  document.getElementById("btn-share-footer").addEventListener("click", copyShareLink);

  // Sync initial motion button state if reduced-motion was active
  btnMotion.classList.toggle("is-active", matrix.enabled);
  applyI18n();
})();
