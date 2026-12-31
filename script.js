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
        example: "掛け金はそのまま（親勝ちのハウスルールも可）。"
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
  }
];

// アプリケーション状態
const state = {
  activeGameId: CASINO_GAMES[0].id,
  largeText: false,
  bjHand: ["A", "K"],
  hlBaseValue: 7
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
    : renderCardRankOrder(game.cardRankOrder, game.cardRankNote);

  gameContentEl.innerHTML = `
    <section class="game-banner">
      <h1 class="ribbon-title">${escapeHtml(game.name)}</h1>
    </section>

    <div class="rules-grid">
      <!-- ゲームの目的 -->
      <section class="rule-panel span-5">
        <span class="panel-ribbon">ゲームの目的</span>
        <p class="objective-lead">${escapeHtml(game.objective.lead)}</p>
        <p class="objective-sub">${escapeHtml(game.objective.sub)}</p>
      </section>

      <!-- カードの数え方 / 強さ -->
      <section class="rule-panel span-7">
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

      <!-- 基本アクション -->
      <section class="rule-panel span-6">
        <span class="panel-ribbon">基本アクション</span>
        <div class="split-items">
          ${game.actions.map(renderRuleItem).join("")}
        </div>
      </section>

      <!-- 特殊ルール -->
      <section class="rule-panel span-6">
        <span class="panel-ribbon">特殊ルール</span>
        <div class="split-items">
          ${game.specialRules.map(renderRuleItem).join("")}
        </div>
      </section>
    </div>
  `;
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
