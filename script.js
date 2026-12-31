/**
 * カジノルールデータ定義
 * 新しいゲームを追加する場合は、この配列にオブジェクトを追加するだけでタブと画面が自動生成されます。
 */
const CASINO_GAMES = [
  {
    id: "blackjack",
    name: "ブラックジャック",
    icon: "🂡",
    objective: {
      lead: "ディーラー（親）より合計「21」に近づける！",
      sub: "合計が「21」を超えたらバースト（即敗北）。"
    },
    cardSectionTitle: "カードの数え方",
    cardValues: [
      {
        badge: "A",
        badgeClass: "is-red",
        title: "A（エース）",
        desc: "1 または 11（有利な方で計算）"
      },
      {
        badge: "2〜10",
        badgeClass: "",
        title: "2〜10",
        desc: "そのままの数字"
      },
      {
        badge: "J Q K",
        badgeClass: "is-red",
        title: "絵札",
        desc: "すべて「10」として計算"
      },
      {
        badge: "BJ 21",
        badgeClass: "is-gold",
        title: "ブラックジャック",
        desc: "A + 10/J/Q/K の最強手札"
      }
    ],
    flow: [
      { icon: "🪙", title: "チップを賭ける", sub: "ベット" },
      { icon: "🃏", title: "2枚ずつ配る", sub: "親の1枚は表向き" },
      { icon: "✋", title: "プレイヤー行動", sub: "HIT / STAND など" },
      { icon: "🎩", title: "ディーラー手番", sub: "親がカードを引く" },
      { icon: "🏆", title: "勝敗判定・配当", sub: "チップの支払い" }
    ],
    actions: [
      {
        icon: "➕",
        name: "HIT（ヒット）",
        desc: "カードをもう1枚追加する。",
        example: "21を超えない限り何枚でも可。"
      },
      {
        icon: "🛑",
        name: "STAND（スタンド）",
        desc: "カードを引かず、現在の合計点で勝負する。",
        example: "手番を終えてディーラーの番へ。"
      }
    ],
    specialRules: [
      {
        icon: "⚡",
        name: "ダブルダウン",
        desc: "賭け金を2倍にして、カードを「あと1枚だけ」引く。",
        example: "合計10・11など手が強い時に有効！"
      },
      {
        icon: "✂️",
        name: "スプリット",
        desc: "最初の2枚が同じ数字の時、手を2つに分け同額を追加し独立勝負。",
        example: "例：8と8が出た時に分割。"
      }
    ],
    helperType: "blackjack",
    helperButtonLabel: "🧮 合計点チェッカー"
  },
  {
    id: "high-low",
    name: "ハイアンドロー",
    icon: "⬆️",
    objective: {
      lead: "基準カード（親）より次のカードが「高い（HIGH）」か「低い（LOW）」かを予想！",
      sub: "予想が当たれば配当獲得！外れたらチップ没収。"
    },
    cardSectionTitle: "カードの強さ",
    cardRankOrder: [
      { label: "A", value: 1, red: false },
      { label: "2", value: 2, red: false },
      { label: "3", value: 3, red: true },
      { label: "4", value: 4, red: true },
      { label: "5", value: 5, red: false },
      { label: "6", value: 6, red: false },
      { label: "7", value: 7, red: true },
      { label: "8", value: 8, red: true },
      { label: "9", value: 9, red: false },
      { label: "10", value: 10, red: false },
      { label: "J", value: 11, red: true },
      { label: "Q", value: 12, red: false },
      { label: "K", value: 13, red: true }
    ],
    cardRankNote: "数字がそのまま強さ（Aが最弱の1、Kが最強の13）",
    flow: [
      { icon: "🪙", title: "チップを賭ける", sub: "ベット" },
      { icon: "🃏", title: "基準カードを配る", sub: "1枚が表向き" },
      { icon: "👆", title: "HIGH / LOW 選択", sub: "予想を宣言" },
      { icon: "🎴", title: "次のカード公開", sub: "カードをめくる" },
      { icon: "🏆", title: "勝敗判定・配当", sub: "チップの支払い" }
    ],
    actions: [
      {
        icon: "🔺",
        name: "HIGH（ハイ）",
        desc: "基準カードより「数字が大きい」と予想する。",
        example: "例：7に対して10やKなら的中"
      },
      {
        icon: "🔻",
        name: "LOW（ロー）",
        desc: "基準カードより「数字が小さい」と予想する。",
        example: "例：7に対して2や5なら的中"
      }
    ],
    specialRules: [
      {
        icon: "🤝",
        name: "タイ（引き分け）",
        desc: "基準カードと同じ数字が出た場合は引き分け。",
        example: "掛け金はそのまま。"
      },
      {
        icon: "🔥",
        name: "ダブルアップ",
        desc: "当たった配当をそのまま賭けて次のカードに連続挑戦！",
        example: "連続的中で配当アップ（外れると没収）。"
      }
    ],
    helperType: "high-low",
    helperButtonLabel: "📊 確率早見ツール"
  },
  {
    id: "baccarat",
    name: "バカラ",
    icon: "👑",
    objective: {
      lead: "プレイヤーとバンカーのどちらが「9」に近いかを予想して賭ける！",
      sub: "合計の「下1桁（一の位）」で勝負。あなたは観客として勝者を当てるだけ！"
    },
    cardSectionTitle: "カードの数え方",
    cardValues: [
      {
        badge: "A",
        badgeClass: "is-red",
        title: "A（エース）",
        desc: "「1」として計算"
      },
      {
        badge: "2〜9",
        badgeClass: "",
        title: "2〜9",
        desc: "そのままの数字"
      },
      {
        badge: "10〜K",
        badgeClass: "is-red",
        title: "10・絵札",
        desc: "すべて「0」として計算"
      },
      {
        badge: "MAX 9",
        badgeClass: "is-gold",
        title: "下1桁で勝負",
        desc: "例：7＋8＝15 →「5」点"
      }
    ],
    flow: [
      { icon: "🪙", title: "勝者を予想し賭ける", sub: "P / B / TIE にベット" },
      { icon: "🃏", title: "2枚ずつ配る", sub: "PとBに2枚ずつ配布" },
      { icon: "✨", title: "ナチュラル判定", sub: "8か9なら即決着" },
      { icon: "🎴", title: "3枚目ルール適用", sub: "条件に応じ自動で追加" },
      { icon: "🏆", title: "勝敗判定・配当", sub: "9に近い方が勝利" }
    ],
    actionsSectionTitle: "賭け方（ベット）",
    actionsSpan: 7,
    actions: [
      {
        icon: "👤",
        name: "PLAYER（P）",
        desc: "プレイヤーの勝利に賭ける。",
        example: "配当：2倍"
      },
      {
        icon: "🎩",
        name: "BANKER（B）",
        desc: "バンカーの勝利に賭ける。",
        example: "配当：2倍"
      },
      {
        icon: "🤝",
        name: "TIE（タイ）",
        desc: "引き分けに賭ける。",
        example: "配当：8倍"
      }
    ],
    specialSectionTitle: "特殊ルール",
    specialSpan: 5,
    specialRules: [
      {
        icon: "✨",
        name: "ナチュラル（8・9）",
        desc: "最初の2枚の合計が8または9なら即勝負確定！",
        example: "お互いに3枚目は引かず、そのまま勝敗判定。"
      },
      {
        icon: "📜",
        name: "3枚目の自動ルール",
        desc: "プレイヤーは合計0〜5で引き、6〜7で停止。",
        example: "バンカーも条件表で自動進行（早見ツール参照）。"
      }
    ],
    helperType: "baccarat",
    helperButtonLabel: "🎴 点数・3枚目チェッカー"
  },
  {
    id: "poker",
    name: "ポーカー",
    bannerTitle: "ポーカー（テキサスホールデム）",
    icon: "🃏",
    fullWidthCardSection: true,
    objective: {
      lead: "手札2枚＋共通カード5枚から「最強の5枚（役）」を作って勝負！",
      sub: "最強の役で勝つか、駆け引き（ブラフ）で相手を全員降ろせば勝利！"
    },
    cardSectionTitle: "役の強さ一覧（強い順：1位 → 10位）",
    pokerHands: [
      {
        rank: 1,
        name: "ロイヤルストレートフラッシュ",
        desc: "同じマークの 10・J・Q・K・A",
        tier: "is-tier-royal",
        cards: [
          { rank: "A", suit: "♠", key: true },
          { rank: "K", suit: "♠", key: true },
          { rank: "Q", suit: "♠", key: true },
          { rank: "J", suit: "♠", key: true },
          { rank: "10", suit: "♠", key: true }
        ]
      },
      {
        rank: 2,
        name: "ストレートフラッシュ",
        desc: "同じマークで数字が5枚連続",
        tier: "is-tier-royal",
        cards: [
          { rank: "9", suit: "♥", key: true },
          { rank: "8", suit: "♥", key: true },
          { rank: "7", suit: "♥", key: true },
          { rank: "6", suit: "♥", key: true },
          { rank: "5", suit: "♥", key: true }
        ]
      },
      {
        rank: 3,
        name: "フォーカード",
        desc: "同じ数字が4枚そろう",
        tier: "is-tier-strong",
        cards: [
          { rank: "Q", suit: "♠", key: true },
          { rank: "Q", suit: "♥", key: true },
          { rank: "Q", suit: "♦", key: true },
          { rank: "Q", suit: "♣", key: true },
          { rank: "4", suit: "♠", key: false }
        ]
      },
      {
        rank: 4,
        name: "フルハウス",
        desc: "同じ数字3枚 ＋ 同じ数字2枚",
        tier: "is-tier-strong",
        cards: [
          { rank: "K", suit: "♠", key: true },
          { rank: "K", suit: "♥", key: true },
          { rank: "K", suit: "♦", key: true },
          { rank: "8", suit: "♣", key: true },
          { rank: "8", suit: "♠", key: true }
        ]
      },
      {
        rank: 5,
        name: "フラッシュ",
        desc: "同じマーク5枚（数字は不問）",
        tier: "is-tier-strong",
        cards: [
          { rank: "A", suit: "♦", key: true },
          { rank: "J", suit: "♦", key: true },
          { rank: "9", suit: "♦", key: true },
          { rank: "6", suit: "♦", key: true },
          { rank: "2", suit: "♦", key: true }
        ]
      },
      {
        rank: 6,
        name: "ストレート",
        desc: "マーク不問で数字が5枚連続",
        tier: "is-tier-mid",
        cards: [
          { rank: "10", suit: "♠", key: true },
          { rank: "9", suit: "♥", key: true },
          { rank: "8", suit: "♦", key: true },
          { rank: "7", suit: "♣", key: true },
          { rank: "6", suit: "♠", key: true }
        ]
      },
      {
        rank: 7,
        name: "スリーカード",
        desc: "同じ数字が3枚そろう",
        tier: "is-tier-mid",
        cards: [
          { rank: "7", suit: "♠", key: true },
          { rank: "7", suit: "♥", key: true },
          { rank: "7", suit: "♦", key: true },
          { rank: "K", suit: "♣", key: false },
          { rank: "3", suit: "♠", key: false }
        ]
      },
      {
        rank: 8,
        name: "ツーペア",
        desc: "同じ数字のペアが2組",
        tier: "is-tier-mid",
        cards: [
          { rank: "J", suit: "♠", key: true },
          { rank: "J", suit: "♦", key: true },
          { rank: "5", suit: "♥", key: true },
          { rank: "5", suit: "♣", key: true },
          { rank: "A", suit: "♠", key: false }
        ]
      },
      {
        rank: 9,
        name: "ワンペア",
        desc: "同じ数字のペアが1組",
        tier: "is-tier-basic",
        cards: [
          { rank: "A", suit: "♠", key: true },
          { rank: "A", suit: "♥", key: true },
          { rank: "10", suit: "♦", key: false },
          { rank: "6", suit: "♣", key: false },
          { rank: "2", suit: "♠", key: false }
        ]
      },
      {
        rank: 10,
        name: "ハイカード",
        desc: "役なし（一番強い数字で勝負）",
        tier: "is-tier-basic",
        cards: [
          { rank: "A", suit: "♣", key: true },
          { rank: "K", suit: "♦", key: false },
          { rank: "9", suit: "♠", key: false },
          { rank: "5", suit: "♥", key: false },
          { rank: "2", suit: "♣", key: false }
        ]
      }
    ],
    pokerHandsNote: "カードの強さ：2 ＜ 3 ＜ … ＜ K ＜ A（最強）　※同じ役なら数字が強い方の勝ち／各役をクリックでチェッカー表示",
    flow: [
      { icon: "🃏", title: "プリフロップ", sub: "手札2枚配布→賭け" },
      { icon: "🎴", title: "フロップ", sub: "共通3枚公開→賭け" },
      { icon: "✨", title: "ターン", sub: "共通4枚目公開→賭け" },
      { icon: "🔥", title: "リバー", sub: "共通5枚目公開→賭け" },
      { icon: "🏆", title: "ショーダウン", sub: "最強5枚で勝敗判定" }
    ],
    actionsSectionTitle: "基本アクション",
    actionsSpan: 7,
    actions: [
      {
        icon: "✋",
        name: "チェック / コール",
        desc: "賭けがなければパス、あれば同額を出して続行。",
        example: "まずは次のカードを見る手堅い選択。"
      },
      {
        icon: "⬆️",
        name: "ベット / レイズ",
        desc: "チップを賭ける、または相手の額に上乗せする。",
        example: "強い手で稼ぐ／ブラフで相手を降ろす！"
      },
      {
        icon: "🏳️",
        name: "フォールド",
        desc: "手札を伏せてその勝負から降りる。",
        example: "勝てない時は早めに降りてチップ温存。"
      }
    ],
    specialSectionTitle: "特殊ルール",
    specialSpan: 5,
    specialRules: [
      {
        icon: "💥",
        name: "オールイン",
        desc: "手持ちの全チップを賭けて勝負する！",
        example: "相手の賭け額に足りない時でも参加可能。"
      },
      {
        icon: "🪙",
        name: "ブラインド（強制賭け）",
        desc: "開始前に親の左隣2名（SB/BB）が自動で賭ける。",
        example: "毎局、親（ボタン）は時計回りに移動。"
      }
    ],
    helperType: "poker",
    helperButtonLabel: "🃏 役判定チェッカー"
  }
];

// アプリケーション状態
const state = {
  activeGameId: CASINO_GAMES[0].id,
  largeText: false,
  bjHand: ["A", "K"],
  hlBaseValue: 7,
  bacPlayer: ["7", "8"],
  bacBanker: ["K", "4"],
  bacHistory: ["player", "player", "banker", "banker"],
  pokerSuit: "♠",
  pokerCards: [
    { rank: "A", suit: "♠" },
    { rank: "K", suit: "♠" },
    { rank: "Q", suit: "♦" },
    { rank: "J", suit: "♠" },
    { rank: "10", suit: "♣" },
    { rank: "9", suit: "♠" },
    { rank: "2", suit: "♠" }
  ]
};

// DOM 参照
const gameNavEl = document.getElementById("gameNav");
const gameContentEl = document.getElementById("gameContent");
const helperOpenBtn = document.getElementById("helperOpenBtn");
const fontSizeBtn = document.getElementById("fontSizeBtn");
const fullscreenBtn = document.getElementById("fullscreenBtn");
const helperModalEl = document.getElementById("helperModal");
const helperModalBodyEl = document.getElementById("helperModalBody");
const helperModalCloseEl = document.getElementById("helperModalClose");

/**
 * 初期化
 */
function init() {
  const hashId = location.hash.replace("#", "");
  if (CASINO_GAMES.some((g) => g.id === hashId)) {
    state.activeGameId = hashId;
  }

  bindGlobalEvents();
  renderNav();
  renderGame();
}

/**
 * イベント設定
 */
function bindGlobalEvents() {
  // 早見ツールモーダルを開く
  helperOpenBtn.addEventListener("click", openHelperModal);
  helperModalCloseEl.addEventListener("click", closeHelperModal);
  helperModalEl.addEventListener("click", (e) => {
    if (e.target === helperModalEl) closeHelperModal();
  });

  // 文字サイズ切替
  fontSizeBtn.addEventListener("click", () => {
    state.largeText = !state.largeText;
    document.documentElement.classList.toggle("large-text", state.largeText);
    fontSizeBtn.setAttribute("aria-pressed", String(state.largeText));
    fontSizeBtn.textContent = state.largeText ? "文字：大きめ" : "文字：標準";
  });

  // 全画面切替
  fullscreenBtn.addEventListener("click", async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // 全画面非対応環境では無視
    }
  });

  document.addEventListener("fullscreenchange", () => {
    fullscreenBtn.textContent = document.fullscreenElement ? "全画面解除" : "全画面";
  });

  // キーボード操作（←/→ でゲーム切替、Esc でモーダルを閉じる）
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && helperModalEl.classList.contains("is-open")) {
      closeHelperModal();
      return;
    }
    if (helperModalEl.classList.contains("is-open")) return;

    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const idx = CASINO_GAMES.findIndex((g) => g.id === state.activeGameId);
      const nextIdx =
        e.key === "ArrowRight"
          ? (idx + 1) % CASINO_GAMES.length
          : (idx - 1 + CASINO_GAMES.length) % CASINO_GAMES.length;
      selectGame(CASINO_GAMES[nextIdx].id);
    }
  });

  window.addEventListener("hashchange", () => {
    const hashId = location.hash.replace("#", "");
    if (CASINO_GAMES.some((g) => g.id === hashId) && hashId !== state.activeGameId) {
      state.activeGameId = hashId;
      renderNav();
      renderGame();
    }
  });
}

function getActiveGame() {
  return CASINO_GAMES.find((g) => g.id === state.activeGameId) || CASINO_GAMES[0];
}

/**
 * ゲーム切替
 */
function selectGame(gameId) {
  if (state.activeGameId === gameId) return;
  state.activeGameId = gameId;
  history.replaceState(null, "", `#${gameId}`);
  renderNav();
  renderGame();
}

/**
 * ゲームタブを描画
 */
function renderNav() {
  gameNavEl.innerHTML = CASINO_GAMES.map((game) => {
    const isActive = game.id === state.activeGameId;
    return `
      <button
        type="button"
        class="game-tab ${isActive ? "is-active" : ""}"
        role="tab"
        aria-selected="${isActive}"
        data-game-id="${game.id}"
      >
        <span aria-hidden="true">${game.icon}</span>
        <span>${escapeHtml(game.name)}</span>
      </button>
    `;
  }).join("");

  gameNavEl.querySelectorAll(".game-tab").forEach((tab) => {
    tab.addEventListener("click", () => selectGame(tab.dataset.gameId));
  });
}

/**
 * 選択中のゲームルールを1ページに描画
 */
function renderGame() {
  const game = getActiveGame();
  helperOpenBtn.textContent = game.helperButtonLabel || "早見ツール";
  helperOpenBtn.style.display = game.helperType ? "" : "none";

  const cardPanelHtml = game.cardValues
    ? renderCardValues(game.cardValues)
    : game.pokerHands
      ? renderPokerHands(game.pokerHands, game.pokerHandsNote)
      : renderCardRankOrder(game.cardRankOrder, game.cardRankNote);

  const actionsTitle = game.actionsSectionTitle || "基本アクション";
  const specialTitle = game.specialSectionTitle || "特殊ルール";
  const actionsSpan = game.actionsSpan || 6;
  const specialSpan = game.specialSpan || 6;
  const actionsColsClass = game.actions.length >= 3 ? "is-three" : "";
  const specialColsClass = game.specialRules.length >= 3 ? "is-three" : "";
  const isFullCard = Boolean(game.fullWidthCardSection);
  const objectiveSpan = isFullCard ? 12 : 5;
  const cardSpan = isFullCard ? 12 : 7;

  gameContentEl.innerHTML = `
    <section class="game-banner">
      <h1 class="ribbon-title">${escapeHtml(game.bannerTitle || game.name)}</h1>
    </section>

    <div class="rules-grid ${isFullCard ? "is-full-card-layout" : ""}">
      <!-- ゲームの目的 -->
      <section class="rule-panel span-${objectiveSpan} ${isFullCard ? "is-compact-objective" : ""}">
        <span class="panel-ribbon">ゲームの目的</span>
        <div class="objective-body">
          <p class="objective-lead">${escapeHtml(game.objective.lead)}</p>
          <p class="objective-sub">${escapeHtml(game.objective.sub)}</p>
        </div>
      </section>

      <!-- カードの数え方 / 強さ -->
      <section class="rule-panel span-${cardSpan}">
        <span class="panel-ribbon">${escapeHtml(game.cardSectionTitle)}</span>
        ${cardPanelHtml}
      </section>

      <!-- ゲームの基本の流れ -->
      <section class="rule-panel span-12">
        <span class="panel-ribbon">ゲームの基本の流れ</span>
        <ol class="flow-list">
          ${game.flow
            .map(
              (step, idx) => `
              <li class="flow-step">
                <div class="flow-head">
                  <span class="flow-num">${idx + 1}</span>
                  <span class="flow-icon" aria-hidden="true">${step.icon}</span>
                </div>
                <div class="flow-title">${escapeHtml(step.title)}</div>
                <div class="flow-sub">${escapeHtml(step.sub)}</div>
              </li>
            `
            )
            .join("")}
        </ol>
      </section>

      <!-- 基本アクション / 賭け方 -->
      <section class="rule-panel span-${actionsSpan}">
        <span class="panel-ribbon">${escapeHtml(actionsTitle)}</span>
        <div class="split-items ${actionsColsClass}">
          ${game.actions.map(renderRuleItem).join("")}
        </div>
      </section>

      <!-- 特殊ルール -->
      <section class="rule-panel span-${specialSpan}">
        <span class="panel-ribbon">${escapeHtml(specialTitle)}</span>
        <div class="split-items ${specialColsClass}">
          ${game.specialRules.map(renderRuleItem).join("")}
        </div>
      </section>
    </div>
  `;

  if (game.pokerHands) {
    gameContentEl.querySelectorAll("[data-poker-example]").forEach((el) => {
      el.addEventListener("click", () => {
        const idx = Number(el.dataset.pokerExample);
        const hand = game.pokerHands[idx];
        if (!hand) return;
        state.pokerCards = hand.cards.map((c) => ({ rank: c.rank, suit: c.suit }));
        openHelperModal();
      });
    });
  }
}

/**
 * カード数え方グリッド（ブラックジャック用）
 */
function renderCardValues(items) {
  return `
    <div class="value-grid">
      ${items
        .map(
          (item) => `
          <div class="value-card">
            <div class="playing-card-badge ${item.badgeClass}">${escapeHtml(item.badge)}</div>
            <div class="value-title">${escapeHtml(item.title)}</div>
            <div class="value-desc">${escapeHtml(item.desc)}</div>
          </div>
        `
        )
        .join("")}
    </div>
  `;
}

/**
 * カード強さ帯（ハイアンドロー用）
 */
function renderCardRankOrder(ranks, note) {
  const chips = ranks
    .map(
      (r, idx) => `
      <span class="rank-chip ${r.red ? "is-red" : ""}">
        <span>${escapeHtml(r.label)}</span>
        <small>${r.value}</small>
      </span>
      ${idx < ranks.length - 1 ? '<span class="rank-arrow" aria-hidden="true">&lt;</span>' : ""}
    `
    )
    .join("");

  return `
    <div class="rank-strip-wrap">
      <div class="rank-strip">
        <span class="rank-edge">最弱</span>
        ${chips}
        <span class="rank-edge">最強</span>
      </div>
      <p class="rank-note">${escapeHtml(note)}</p>
    </div>
  `;
}

/**
 * ポーカー役ランキンググリッド（5枚ミニトランプ付き・ポーカー用）
 */
function renderPokerHands(hands, note) {
  const isRed = (suit) => suit === "♥" || suit === "♦";

  return `
    <div class="poker-hands-wrap">
      <div class="poker-strength-bar">
        <span class="strength-edge is-strong">👑 最強（1位）</span>
        <div class="strength-track" aria-hidden="true"></div>
        <span class="strength-edge is-weak">最弱（10位）</span>
        <span class="strength-legend" aria-label="カードの凡例">
          <span class="legend-item"><span class="legend-swatch is-key"></span>役になるカード</span>
          <span class="legend-item"><span class="legend-swatch is-kicker"></span>それ以外</span>
        </span>
      </div>

      <div class="poker-hands-grid">
        ${hands
          .map(
            (h, idx) => `
            <button
              type="button"
              class="poker-hand-chip ${h.tier}"
              data-poker-example="${idx}"
              title="クリックすると「${escapeHtml(h.name)}」をチェッカーで確認できます"
            >
              <div class="poker-hand-head">
                <span class="poker-hand-rank">${h.rank}位</span>
                <span class="poker-hand-name">${escapeHtml(h.name)}</span>
              </div>
              <div class="poker-mini-hand" aria-hidden="true">
                ${h.cards
                  .map(
                    (c) => `
                    <span class="mini-card ${isRed(c.suit) ? "is-red" : ""} ${c.key ? "is-key" : "is-kicker"}">
                      <span class="mini-card-rank">${escapeHtml(c.rank)}</span>
                      <span class="mini-card-suit">${escapeHtml(c.suit)}</span>
                    </span>
                  `
                  )
                  .join("")}
              </div>
              <div class="poker-hand-desc">${escapeHtml(h.desc)}</div>
            </button>
          `
          )
          .join("")}
      </div>
      <p class="rank-note">${escapeHtml(note)}</p>
    </div>
  `;
}

/**
 * アクション・特殊ルールカード
 */
function renderRuleItem(item) {
  return `
    <article class="rule-item">
      <div class="rule-item-head">
        <span class="rule-item-badge" aria-hidden="true">${item.icon}</span>
        <h2 class="rule-item-name">${escapeHtml(item.name)}</h2>
      </div>
      <p class="rule-item-desc">${escapeHtml(item.desc)}</p>
      ${item.example ? `<p class="rule-item-example">${escapeHtml(item.example)}</p>` : ""}
    </article>
  `;
}

/**
 * 早見ツールモーダル制御
 */
function openHelperModal() {
  const game = getActiveGame();
  if (game.helperType === "blackjack") {
    renderBlackjackCalculator(helperModalBodyEl);
  } else if (game.helperType === "high-low") {
    renderHighLowProbability(helperModalBodyEl);
  } else if (game.helperType === "baccarat") {
    renderBaccaratChecker(helperModalBodyEl);
  } else if (game.helperType === "poker") {
    renderPokerChecker(helperModalBodyEl);
  } else {
    return;
  }
  helperModalEl.classList.add("is-open");
  helperModalEl.setAttribute("aria-hidden", "false");
}

function closeHelperModal() {
  helperModalEl.classList.remove("is-open");
  helperModalEl.setAttribute("aria-hidden", "true");
}

/**
 * ブラックジャック：合計点チェッカー
 */
function renderBlackjackCalculator(container) {
  const ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  const { total, isSoft, isBlackjack, isBust } = calcBlackjackScore(state.bjHand);

  let statusText = isSoft ? `ソフト ${total}` : `合計 ${total}`;
  let statusClass = "";
  if (isBlackjack) {
    statusText = "BLACKJACK!（最強 21）";
    statusClass = "is-win";
  } else if (isBust) {
    statusText = "BURST（21オーバーで敗北）";
    statusClass = "is-lose";
  } else if (total === 21) {
    statusText = "21点！";
    statusClass = "is-win";
  } else if (state.bjHand.length === 0) {
    statusText = "カードを選んでください";
  }

  container.innerHTML = `
    <h2 class="helper-title" id="helperModalTitle">🧮 ブラックジャック 合計点チェッカー</h2>
    <p class="helper-hint">カードをクリックして手札に追加（Aの 1 / 11 を自動計算します）</p>
    <div class="card-picker">
      ${ranks.map((r) => `<button type="button" class="pick-card-btn" data-bj-card="${r}">${r}</button>`).join("")}
      <button type="button" class="pick-card-btn is-action" id="bjUndoBtn">1枚戻す</button>
      <button type="button" class="pick-card-btn is-action" id="bjResetBtn">リセット</button>
    </div>
    <div class="sim-result">
      <div class="sim-hand">
        ${
          state.bjHand.length > 0
            ? state.bjHand.map((c) => `<span class="sim-card-chip">${c}</span>`).join("")
            : '<span class="helper-hint" style="margin:0;">まだカードがありません</span>'
        }
      </div>
      <div class="sim-score-box">
        <span class="sim-score">${total} 点</span>
        <span class="sim-status ${statusClass}">${statusText}</span>
      </div>
    </div>
  `;

  container.querySelectorAll("[data-bj-card]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.bjHand.length >= 10) return;
      state.bjHand.push(btn.dataset.bjCard);
      renderBlackjackCalculator(container);
    });
  });

  document.getElementById("bjUndoBtn").addEventListener("click", () => {
    state.bjHand.pop();
    renderBlackjackCalculator(container);
  });

  document.getElementById("bjResetBtn").addEventListener("click", () => {
    state.bjHand = [];
    renderBlackjackCalculator(container);
  });
}

function calcBlackjackScore(cards) {
  let total = 0;
  let aces = 0;

  for (const card of cards) {
    if (card === "A") {
      aces += 1;
      total += 11;
    } else if (card === "J" || card === "Q" || card === "K") {
      total += 10;
    } else {
      total += Number(card);
    }
  }

  while (total > 21 && aces > 0) {
    total -= 10;
    aces -= 1;
  }

  return {
    total,
    isSoft: aces > 0 && total <= 21,
    isBlackjack: cards.length === 2 && total === 21,
    isBust: total > 21
  };
}

/**
 * ハイアンドロー：基準カード別 HIGH / LOW 確率早見ツール
 */
function renderHighLowProbability(container) {
  const ranks = [
    { label: "A", val: 1 },
    { label: "2", val: 2 },
    { label: "3", val: 3 },
    { label: "4", val: 4 },
    { label: "5", val: 5 },
    { label: "6", val: 6 },
    { label: "7", val: 7 },
    { label: "8", val: 8 },
    { label: "9", val: 9 },
    { label: "10", val: 10 },
    { label: "J", val: 11 },
    { label: "Q", val: 12 },
    { label: "K", val: 13 }
  ];

  const base = state.hlBaseValue;
  const highCount = (13 - base) * 4;
  const lowCount = (base - 1) * 4;
  const tieCount = 3;
  const remaining = 51;
  const pct = (count) => `${((count / remaining) * 100).toFixed(1)}%`;

  container.innerHTML = `
    <h2 class="helper-title" id="helperModalTitle">📊 ハイアンドロー 確率早見ツール</h2>
    <p class="helper-hint">基準カードを選ぶと、残り51枚に対する HIGH / LOW / タイ の目安を表示します</p>
    <div class="card-picker">
      ${ranks
        .map(
          (r) => `
          <button
            type="button"
            class="pick-card-btn ${r.val === base ? "is-selected" : ""}"
            data-hl-val="${r.val}"
          >${r.label}</button>
        `
        )
        .join("")}
    </div>
    <div class="sim-result">
      <div class="prob-bars">
        <div class="prob-box">
          <div class="prob-label">🔺 HIGH（大きい）</div>
          <div class="prob-value">${pct(highCount)}</div>
          <div class="prob-sub">${highCount} / ${remaining} 枚</div>
        </div>
        <div class="prob-box">
          <div class="prob-label">🔻 LOW（小さい）</div>
          <div class="prob-value">${pct(lowCount)}</div>
          <div class="prob-sub">${lowCount} / ${remaining} 枚</div>
        </div>
        <div class="prob-box">
          <div class="prob-label">🤝 タイ（同じ数字）</div>
          <div class="prob-value">${pct(tieCount)}</div>
          <div class="prob-sub">${tieCount} / ${remaining} 枚</div>
        </div>
      </div>
    </div>
  `;

  container.querySelectorAll("[data-hl-val]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.hlBaseValue = Number(btn.dataset.hlVal);
      renderHighLowProbability(container);
    });
  });
}

/**
 * バカラ：点数＆3枚目判定ツール
 */
function baccaratCardValue(card) {
  if (card === "A") return 1;
  if (card === "10" || card === "J" || card === "Q" || card === "K") return 0;
  return Number(card);
}

function baccaratHandScore(cards) {
  const sum = cards.reduce((acc, card) => acc + baccaratCardValue(card), 0);
  return sum % 10;
}

function evaluateBaccarat(playerCards, bankerCards) {
  const pCount = playerCards.length;
  const bCount = bankerCards.length;
  const pScore = baccaratHandScore(playerCards);
  const bScore = baccaratHandScore(bankerCards);

  if (pCount < 2) {
    return {
      pScore,
      bScore,
      pStatus: `${pCount} / 2 枚`,
      bStatus: `${bCount} / 2 枚`,
      nextTarget: "player",
      isComplete: false,
      verdict: "",
      verdictClass: "",
      message: "プレイヤーの最初の2枚を選んでください"
    };
  }

  if (bCount < 2) {
    return {
      pScore,
      bScore,
      pStatus: `2枚合計 ${pScore}点`,
      bStatus: `${bCount} / 2 枚`,
      nextTarget: "banker",
      isComplete: false,
      verdict: "",
      verdictClass: "",
      message: "バンカーの最初の2枚を選んでください"
    };
  }

  const p2 = baccaratHandScore(playerCards.slice(0, 2));
  const b2 = baccaratHandScore(bankerCards.slice(0, 2));

  // ナチュラル（最初の2枚で8または9）
  if (p2 >= 8 || b2 >= 8) {
    const verdictInfo = getBaccaratVerdict(pScore, bScore);
    return {
      pScore,
      bScore,
      pStatus: p2 >= 8 ? `✨ ナチュラル ${p2}` : "スタンド",
      bStatus: b2 >= 8 ? `✨ ナチュラル ${b2}` : "スタンド",
      nextTarget: null,
      isComplete: true,
      ...verdictInfo,
      message: "ナチュラル（8・9）のため3枚目は引かず即決着！"
    };
  }

  // プレイヤーの3枚目判定（0〜5で引く、6〜7でスタンド）
  const playerDraws = p2 <= 5;
  if (playerDraws && pCount < 3) {
    return {
      pScore,
      bScore,
      pStatus: "3枚目を引く（0〜5）",
      bStatus: "プレイヤー待機中",
      nextTarget: "player",
      isComplete: false,
      verdict: "",
      verdictClass: "",
      message: `プレイヤーは2枚合計「${p2}」のため、3枚目を引きます`
    };
  }

  // バンカーの3枚目判定
  let bankerDraws = false;
  let bankerReason = "";

  if (!playerDraws) {
    bankerDraws = b2 <= 5;
    bankerReason = bankerDraws
      ? `Pスタンド・B合計「${b2}」（0〜5）のため引く`
      : `Pスタンド・B合計「${b2}」（6〜7）のためスタンド`;
  } else {
    const p3Val = baccaratCardValue(playerCards[2]);
    if (b2 <= 2) {
      bankerDraws = true;
      bankerReason = `B合計「${b2}」（0〜2）は無条件で引く`;
    } else if (b2 === 3) {
      bankerDraws = p3Val !== 8;
      bankerReason = `B合計「3」× P3枚目「${p3Val}」（8以外で引く）`;
    } else if (b2 === 4) {
      bankerDraws = p3Val >= 2 && p3Val <= 7;
      bankerReason = `B合計「4」× P3枚目「${p3Val}」（2〜7で引く）`;
    } else if (b2 === 5) {
      bankerDraws = p3Val >= 4 && p3Val <= 7;
      bankerReason = `B合計「5」× P3枚目「${p3Val}」（4〜7で引く）`;
    } else if (b2 === 6) {
      bankerDraws = p3Val === 6 || p3Val === 7;
      bankerReason = `B合計「6」× P3枚目「${p3Val}」（6〜7で引く）`;
    } else {
      bankerDraws = false;
      bankerReason = "B合計「7」は無条件でスタンド";
    }
  }

  if (bankerDraws && bCount < 3) {
    return {
      pScore,
      bScore,
      pStatus: playerDraws ? "3枚目済" : "スタンド（6〜7）",
      bStatus: "3枚目を引く",
      nextTarget: "banker",
      isComplete: false,
      verdict: "",
      verdictClass: "",
      message: `バンカーは3枚目を引きます（${bankerReason}）`
    };
  }

  const verdictInfo = getBaccaratVerdict(pScore, bScore);
  const finishNote = bankerDraws
    ? `${bankerReason} → 3枚目を追加して決着`
    : `${bankerReason} → バンカーはスタンドして決着`;

  return {
    pScore,
    bScore,
    pStatus: playerDraws ? "3枚目済" : "スタンド",
    bStatus: bankerDraws ? "3枚目済" : "スタンド",
    nextTarget: null,
    isComplete: true,
    ...verdictInfo,
    message: finishNote
  };
}

function getBaccaratVerdict(pScore, bScore) {
  if (pScore > bScore) {
    return {
      verdict: `🏆 PLAYER WIN!（${pScore} 対 ${bScore}）`,
      verdictClass: "is-player"
    };
  }
  if (bScore > pScore) {
    return {
      verdict: `🏆 BANKER WIN!（${pScore} 対 ${bScore}）`,
      verdictClass: "is-banker"
    };
  }
  return {
    verdict: `🤝 TIE 引き分け（${pScore} 対 ${bScore}）`,
    verdictClass: "is-tie"
  };
}

function renderBaccaratChecker(container) {
  const ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  const result = evaluateBaccarat(state.bacPlayer, state.bacBanker);
  const targetLabel =
    result.nextTarget === "player"
      ? "👤 プレイヤー"
      : result.nextTarget === "banker"
        ? "🎩 バンカー"
        : "決着済み";

  const renderCards = (cards) =>
    cards.length > 0
      ? cards
          .map(
            (c) =>
              `<span class="sim-card-chip">${escapeHtml(c)}<small class="bac-card-pt">${baccaratCardValue(c)}</small></span>`
          )
          .join("")
      : '<span class="helper-hint" style="margin:0;">未配布</span>';

  container.innerHTML = `
    <h2 class="helper-title" id="helperModalTitle">🎴 バカラ 点数・3枚目チェッカー</h2>
    <p class="helper-hint">カードを順番に選ぶと、下1桁の点数・3枚目の要否・勝敗を自動判定します（現在入力先：<strong>${targetLabel}</strong>）</p>

    <div class="card-picker">
      ${ranks
        .map(
          (r) =>
            `<button type="button" class="pick-card-btn" data-bac-card="${r}" ${result.isComplete ? "disabled" : ""}>${r}</button>`
        )
        .join("")}
      <button type="button" class="pick-card-btn is-action" id="bacUndoBtn">1枚戻す</button>
      <button type="button" class="pick-card-btn is-action" id="bacResetBtn">リセット</button>
    </div>

    <div class="bac-hands">
      <div class="bac-hand-box is-player-box ${result.nextTarget === "player" ? "is-active-target" : ""}">
        <div class="bac-hand-head">
          <span class="bac-side-label">👤 PLAYER</span>
          <span class="bac-hand-score">${result.pScore} 点</span>
        </div>
        <div class="sim-hand">${renderCards(state.bacPlayer)}</div>
        <div class="bac-hand-status">${escapeHtml(result.pStatus)}</div>
      </div>

      <div class="bac-hand-box is-banker-box ${result.nextTarget === "banker" ? "is-active-target" : ""}">
        <div class="bac-hand-head">
          <span class="bac-side-label">🎩 BANKER</span>
          <span class="bac-hand-score">${result.bScore} 点</span>
        </div>
        <div class="sim-hand">${renderCards(state.bacBanker)}</div>
        <div class="bac-hand-status">${escapeHtml(result.bStatus)}</div>
      </div>
    </div>

    <div class="bac-summary">
      ${result.verdict ? `<div class="sim-status ${result.verdictClass}">${escapeHtml(result.verdict)}</div>` : ""}
      <p class="bac-message">${escapeHtml(result.message)}</p>
    </div>

    <details class="bac-tableau">
      <summary>📜 バンカーの3枚目条件早見表（プレイヤーが3枚目を引いた時）</summary>
      <table class="bac-table">
        <thead>
          <tr>
            <th>バンカー2枚合計</th>
            <th>3枚目を引く（Pの3枚目）</th>
            <th>スタンド（引かない）</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>0・1・2</td><td>常に引く</td><td>—</td></tr>
          <tr><td>3</td><td>8以外（0〜7, 9）</td><td>8</td></tr>
          <tr><td>4</td><td>2〜7</td><td>0, 1, 8, 9</td></tr>
          <tr><td>5</td><td>4〜7</td><td>0〜3, 8, 9</td></tr>
          <tr><td>6</td><td>6・7</td><td>0〜5, 8, 9</td></tr>
          <tr><td>7</td><td>—</td><td>常にスタンド</td></tr>
        </tbody>
      </table>
      <p class="bac-table-note">※プレイヤーがスタンド（6・7）の場合、バンカーは0〜5で引き、6〜7でスタンドします。</p>
    </details>
  `;

  container.querySelectorAll("[data-bac-card]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const current = evaluateBaccarat(state.bacPlayer, state.bacBanker);
      if (current.isComplete || !current.nextTarget) return;
      if (current.nextTarget === "player") {
        state.bacPlayer.push(btn.dataset.bacCard);
        state.bacHistory.push("player");
      } else {
        state.bacBanker.push(btn.dataset.bacCard);
        state.bacHistory.push("banker");
      }
      renderBaccaratChecker(container);
    });
  });

  document.getElementById("bacUndoBtn").addEventListener("click", () => {
    const last = state.bacHistory.pop();
    if (last === "player") {
      state.bacPlayer.pop();
    } else if (last === "banker") {
      state.bacBanker.pop();
    }
    renderBaccaratChecker(container);
  });

  document.getElementById("bacResetBtn").addEventListener("click", () => {
    state.bacPlayer = [];
    state.bacBanker = [];
    state.bacHistory = [];
    renderBaccaratChecker(container);
  });
}

/**
 * ポーカー：役判定チェッカー（5〜7枚から最強の5枚を自動判定）
 */
const POKER_RANK_VALUE = {
  "2": 2,
  "3": 3,
  "4": 4,
  "5": 5,
  "6": 6,
  "7": 7,
  "8": 8,
  "9": 9,
  "10": 10,
  J: 11,
  Q: 12,
  K: 13,
  A: 14
};

const POKER_VALUE_LABEL = {
  2: "2",
  3: "3",
  4: "4",
  5: "5",
  6: "6",
  7: "7",
  8: "8",
  9: "9",
  10: "10",
  11: "J",
  12: "Q",
  13: "K",
  14: "A"
};

function compareScoreVectors(a, b) {
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) {
    const av = a[i] || 0;
    const bv = b[i] || 0;
    if (av !== bv) return av - bv;
  }
  return 0;
}

function evaluateFiveCardPoker(cards) {
  const values = cards.map((c) => POKER_RANK_VALUE[c.rank]).sort((a, b) => b - a);
  const suits = cards.map((c) => c.suit);
  const isFlush = suits.every((s) => s === suits[0]);

  const counts = {};
  for (const v of values) {
    counts[v] = (counts[v] || 0) + 1;
  }

  const uniqueDesc = Object.keys(counts)
    .map(Number)
    .sort((a, b) => b - a);

  let isStraight = false;
  let straightHigh = 0;
  if (uniqueDesc.length === 5) {
    if (uniqueDesc[0] - uniqueDesc[4] === 4) {
      isStraight = true;
      straightHigh = uniqueDesc[0];
    } else if (
      uniqueDesc[0] === 14 &&
      uniqueDesc[1] === 5 &&
      uniqueDesc[2] === 4 &&
      uniqueDesc[3] === 3 &&
      uniqueDesc[4] === 2
    ) {
      isStraight = true;
      straightHigh = 5;
    }
  }

  const groups = Object.entries(counts)
    .map(([v, cnt]) => ({ value: Number(v), count: cnt }))
    .sort((a, b) => b.count - a.count || b.value - a.value);

  if (isFlush && isStraight) {
    if (straightHigh === 14) {
      return {
        category: 9,
        name: "ロイヤルストレートフラッシュ",
        detail: "10〜Aの同柄ストレート（最強役！）",
        vector: [9, 14]
      };
    }
    return {
      category: 8,
      name: "ストレートフラッシュ",
      detail: `${POKER_VALUE_LABEL[straightHigh]}ハイ`,
      vector: [8, straightHigh]
    };
  }

  if (groups[0].count === 4) {
    return {
      category: 7,
      name: "フォーカード",
      detail: `${POKER_VALUE_LABEL[groups[0].value]}が4枚`,
      vector: [7, groups[0].value, groups[1].value]
    };
  }

  if (groups[0].count === 3 && groups[1].count === 2) {
    return {
      category: 6,
      name: "フルハウス",
      detail: `${POKER_VALUE_LABEL[groups[0].value]}×3 ＋ ${POKER_VALUE_LABEL[groups[1].value]}×2`,
      vector: [6, groups[0].value, groups[1].value]
    };
  }

  if (isFlush) {
    return {
      category: 5,
      name: "フラッシュ",
      detail: `${POKER_VALUE_LABEL[values[0]]}ハイ（同柄5枚）`,
      vector: [5, ...values]
    };
  }

  if (isStraight) {
    return {
      category: 4,
      name: "ストレート",
      detail: `${POKER_VALUE_LABEL[straightHigh]}ハイ`,
      vector: [4, straightHigh]
    };
  }

  if (groups[0].count === 3) {
    const kickers = groups.slice(1).map((g) => g.value);
    return {
      category: 3,
      name: "スリーカード",
      detail: `${POKER_VALUE_LABEL[groups[0].value]}が3枚`,
      vector: [3, groups[0].value, ...kickers]
    };
  }

  if (groups[0].count === 2 && groups[1].count === 2) {
    return {
      category: 2,
      name: "ツーペア",
      detail: `${POKER_VALUE_LABEL[groups[0].value]} ＆ ${POKER_VALUE_LABEL[groups[1].value]}`,
      vector: [2, groups[0].value, groups[1].value, groups[2].value]
    };
  }

  if (groups[0].count === 2) {
    const kickers = groups.slice(1).map((g) => g.value);
    return {
      category: 1,
      name: "ワンペア",
      detail: `${POKER_VALUE_LABEL[groups[0].value]}のペア`,
      vector: [1, groups[0].value, ...kickers]
    };
  }

  return {
    category: 0,
    name: "ハイカード",
    detail: `役なし（${POKER_VALUE_LABEL[values[0]]}ハイ）`,
    vector: [0, ...values]
  };
}

function evaluateBestPokerHand(cards) {
  if (cards.length < 5) return null;

  let best = null;
  let bestIndices = [];
  const n = cards.length;

  for (let a = 0; a < n - 4; a++) {
    for (let b = a + 1; b < n - 3; b++) {
      for (let c = b + 1; c < n - 2; c++) {
        for (let d = c + 1; d < n - 1; d++) {
          for (let e = d + 1; e < n; e++) {
            const combo = [cards[a], cards[b], cards[c], cards[d], cards[e]];
            const evalRes = evaluateFiveCardPoker(combo);
            if (!best || compareScoreVectors(evalRes.vector, best.vector) > 0) {
              best = evalRes;
              bestIndices = [a, b, c, d, e];
            }
          }
        }
      }
    }
  }

  return { ...best, bestIndices };
}

function renderPokerChecker(container) {
  const suits = [
    { symbol: "♠", name: "スペード", red: false },
    { symbol: "♥", name: "ハート", red: true },
    { symbol: "♦", name: "ダイヤ", red: true },
    { symbol: "♣", name: "クラブ", red: false }
  ];
  const ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  const activeSuit = state.pokerSuit;
  const cards = state.pokerCards;
  const isFull = cards.length >= 7;

  const hasCard = (rank, suit) => cards.some((c) => c.rank === rank && c.suit === suit);
  const evalResult = evaluateBestPokerHand(cards);
  const bestSet = new Set(evalResult ? evalResult.bestIndices : []);

  const isRedSuit = (suit) => suit === "♥" || suit === "♦";

  const statusHtml = evalResult
    ? `
      <div class="poker-verdict">
        <span class="sim-status ${evalResult.category >= 5 ? "is-win" : "is-player"}">${escapeHtml(evalResult.name)}</span>
        <span class="poker-verdict-detail">${escapeHtml(evalResult.detail)}</span>
      </div>
      <p class="bac-message">${
        cards.length > 5
          ? `全${cards.length}枚の中から、金枠のベスト5枚が自動選択されています。`
          : "さらに最大7枚まで追加して、手札2枚＋場5枚の組み合わせを確認できます。"
      }</p>
    `
    : `<p class="bac-message">あと <strong>${5 - cards.length}枚</strong> 選ぶと役を自動判定します（5〜7枚対応・選択済みカードはクリックで削除可）。</p>`;

  container.innerHTML = `
    <h2 class="helper-title" id="helperModalTitle">🃏 ポーカー 役判定チェッカー</h2>
    <p class="helper-hint">マークと数字でカードを5〜7枚選ぶと、最強の5枚の役を自動判定します（${cards.length} / 7 枚）</p>

    <div class="suit-picker" role="group" aria-label="マーク選択">
      ${suits
        .map(
          (s) => `
          <button
            type="button"
            class="suit-btn ${s.red ? "is-red" : ""} ${s.symbol === activeSuit ? "is-selected" : ""}"
            data-poker-suit="${s.symbol}"
          >${s.symbol} ${s.name}</button>
        `
        )
        .join("")}
    </div>

    <div class="card-picker">
      ${ranks
        .map((r) => {
          const picked = hasCard(r, activeSuit);
          const redClass = isRedSuit(activeSuit) ? "is-red-card" : "";
          return `
            <button
              type="button"
              class="pick-card-btn ${redClass} ${picked ? "is-selected" : ""}"
              data-poker-rank="${r}"
              ${picked || isFull ? "disabled" : ""}
            >${r}${activeSuit}</button>
          `;
        })
        .join("")}
      <button type="button" class="pick-card-btn is-action" id="pokerRandomBtn">ランダム7枚</button>
      <button type="button" class="pick-card-btn is-action" id="pokerUndoBtn">1枚戻す</button>
      <button type="button" class="pick-card-btn is-action" id="pokerResetBtn">リセット</button>
    </div>

    <div class="sim-result poker-sim-box">
      <div class="sim-hand">
        ${
          cards.length > 0
            ? cards
                .map(
                  (c, idx) => `
                  <button
                    type="button"
                    class="sim-card-chip poker-card-chip ${isRedSuit(c.suit) ? "is-red-card" : ""} ${bestSet.has(idx) ? "is-best" : ""}"
                    data-poker-remove="${idx}"
                    title="クリックでこのカードを外す"
                  >${escapeHtml(c.rank)}${escapeHtml(c.suit)}</button>
                `
                )
                .join("")
            : '<span class="helper-hint" style="margin:0;">まだカードがありません</span>'
        }
      </div>
      <div class="poker-result-info">${statusHtml}</div>
    </div>

    <details class="bac-tableau">
      <summary>📜 ポーカー役一覧・具体例を見る（強い順）</summary>
      <table class="bac-table">
        <thead>
          <tr>
            <th>順位・役名</th>
            <th>カード例</th>
            <th>成立条件</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>1. ロイヤルSF</td><td>A♠ K♠ Q♠ J♠ 10♠</td><td>10〜Aの同マーク連番</td></tr>
          <tr><td>2. ストレートF</td><td>9♥ 8♥ 7♥ 6♥ 5♥</td><td>同マークの連番5枚</td></tr>
          <tr><td>3. フォーカード</td><td>Q♠ Q♥ Q♦ Q♣ 4♠</td><td>同じ数字が4枚</td></tr>
          <tr><td>4. フルハウス</td><td>K♠ K♥ K♦ 8♣ 8♠</td><td>同じ数字3枚＋2枚</td></tr>
          <tr><td>5. フラッシュ</td><td>A♦ J♦ 9♦ 6♦ 2♦</td><td>同じマークが5枚</td></tr>
          <tr><td>6. ストレート</td><td>10♠ 9♥ 8♦ 7♣ 6♠</td><td>数字が5枚連続（※A-2-3-4-5も可）</td></tr>
          <tr><td>7. スリーカード</td><td>7♠ 7♥ 7♦ K♣ 3♠</td><td>同じ数字が3枚</td></tr>
          <tr><td>8. ツーペア</td><td>J♠ J♦ 5♥ 5♣ A♠</td><td>ペアが2組</td></tr>
          <tr><td>9. ワンペア</td><td>A♠ A♥ 10♦ 6♣ 2♠</td><td>同じ数字が2枚</td></tr>
          <tr><td>10. ハイカード</td><td>A♣ K♦ 9♠ 5♥ 2♣</td><td>役なし（一番強い数字で勝負）</td></tr>
        </tbody>
      </table>
      <p class="bac-table-note">※K-A-2-3-4のようにAをまたぐ連番はストレートになりません。</p>
    </details>
  `;

  container.querySelectorAll("[data-poker-suit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.pokerSuit = btn.dataset.pokerSuit;
      renderPokerChecker(container);
    });
  });

  container.querySelectorAll("[data-poker-rank]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const rank = btn.dataset.pokerRank;
      if (state.pokerCards.length >= 7 || hasCard(rank, activeSuit)) return;
      state.pokerCards.push({ rank, suit: activeSuit });
      renderPokerChecker(container);
    });
  });

  container.querySelectorAll("[data-poker-remove]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.pokerRemove);
      state.pokerCards.splice(idx, 1);
      renderPokerChecker(container);
    });
  });

  document.getElementById("pokerRandomBtn").addEventListener("click", () => {
    const deck = [];
    for (const s of suits) {
      for (const r of ranks) {
        deck.push({ rank: r, suit: s.symbol });
      }
    }
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    state.pokerCards = deck.slice(0, 7);
    renderPokerChecker(container);
  });

  document.getElementById("pokerUndoBtn").addEventListener("click", () => {
    state.pokerCards.pop();
    renderPokerChecker(container);
  });

  document.getElementById("pokerResetBtn").addEventListener("click", () => {
    state.pokerCards = [];
    renderPokerChecker(container);
  });
}

/**
 * HTMLエスケープ
 */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

init();
