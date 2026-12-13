const QUICK_ACTIONS = [
  { label: "Oui", icon: 5584, tone: "mint" },
  { label: "Non", icon: 5526, tone: "blush" },
  { label: "Je veux", icon: 5441, tone: "mint" },
  { label: "Je ne veux pas", icon: 5525, tone: "blush" },
  { label: "Aide-moi", icon: 7171, tone: "lavender" },
  { label: "Stop", icon: 8289, tone: "blush" },
  { label: "Encore", icon: 32753, tone: "sky" },
  { label: "Toilettes", icon: 5921, tone: "peach" },
  { label: "J’ai mal", icon: 2367, tone: "blush" },
  { label: "Pause", icon: 27339, tone: "mint" },
  { label: "Trop de bruit", icon: 7157, tone: "blush" },
  { label: "Fatigué", icon: 35537, tone: "sky" },
];

const CORE_ACTIONS = [
  { label: "Non", speech: "Non", icon: 5526, tone: "blush" },
  { label: "Stop", speech: "Stop", icon: 8289, tone: "blush", stopsAudio: true },
  { label: "Aide-moi", speech: "Aide-moi", icon: 7171, tone: "lavender" },
  { label: "Pause", speech: "J’ai besoin d’une pause", icon: 27339, tone: "mint" },
  { label: "Encore", speech: "Encore", icon: 32753, tone: "sky" },
  { label: "C’est fini", speech: "C’est fini", icon: 8081, tone: "mint" },
  { label: "J’ai mal", speech: "J’ai mal", icon: 2367, tone: "blush" },
  { label: "Je ne comprends pas", speech: "Je ne comprends pas", icon: 36719, tone: "sky" },
];

const DEFAULT_CATEGORIES = [
  {
    id: "social",
    label: "Mots-outils & Social",
    icon: 6944,
    color: "#5c64e9",
    tabColor: "#e1e9ff",
    cards: [
      ["Je / Moi", 6632, "lemon"], ["Toi", 6625, "lemon"], ["Il / Elle", 6481, "lemon"], ["Nous", 7183, "lemon"], ["Bonjour", 6944, "lavender"], ["Au revoir", 6028, "lavender"],
      ["Merci", 8129, "lavender"], ["S’il te plaît", 38907, "lavender"], ["Pardon", 11625, "lavender"], ["Bravo", 38566, "lavender"], ["C’est fini", 8081, "mint"], ["Quoi ?", 22620, "sky"],
      ["Qui ?", 9853, "sky"], ["Pourquoi ?", 36719, "sky"], ["Où ?", 7764, "sky"], ["Quand ?", 32874, "sky"], ["Avec", 7064, "white"], ["Sans", 7813, "white"],
      ["Plus", 3220, "sky"], ["Moins", 5512, "sky"], ["Grand", 25782, "sky"], ["Petit", 25839, "sky"],
    ],
  },
  {
    id: "food",
    label: "Manger & Boire",
    icon: 6456,
    color: "#ff7b28",
    tabColor: "#ffefd9",
    cards: [
      ["Manger", 6456, "mint"], ["Boire", 6061, "mint"], ["Verre d’eau", 32464, "peach"], ["Coca-Cola", 2338, "peach"], ["Café", 24479, "peach"], ["Jus de fruit", 11461, "peach"],
      ["Lait", 2445, "peach"], ["Chocolat", 25940, "peach"], ["Pain", 2494, "peach"], ["Pain de mie", 2865, "peach"], ["Beurre", 2461, "peach"], ["Confiture", 2470, "peach"],
      ["Gâteau", 2502, "peach"], ["Fruit", 28339, "peach"], ["Pomme", 2462, "peach"], ["Banane", 2530, "peach"], ["Yaourt", 2618, "peach"], ["Fromage", 2541, "peach"],
      ["Viande", 2316, "peach"], ["Poulet", 4952, "peach"], ["Poisson", 2519, "peach"], ["Pâtes", 8652, "peach"], ["Riz", 6911, "peach"], ["Légumes", 29131, "peach"], ["Soupe", 2573, "peach"],
      ["C’est chaud", 2300, "sky"], ["C’est froid", 4652, "sky"], ["C’est bon", 4581, "sky"],
    ],
  },
  {
    id: "emotions",
    label: "Émotions & Corps",
    icon: 35547,
    color: "#f6a600",
    tabColor: "#fff3c9",
    cards: [
      ["Content", 35547, "sky"], ["Triste", 35545, "sky"], ["En colère", 35567, "blush"], ["J’ai peur", 10261, "sky"], ["Fatigué", 35537, "sky"], ["J’ai mal", 2367, "blush"],
      ["Malade", 3308, "blush"], ["Dormir", 6479, "mint"], ["Câlin", 4550, "lavender"], ["Calme", 31310, "sky"], ["Trop de bruit", 7157, "blush"], ["Tête", 2673, "peach"],
      ["Ventre", 2786, "peach"], ["Dents", 10267, "peach"], ["Laver les mains", 8977, "mint"], ["S’habiller", 6627, "mint"], ["Chaussures", 32922, "peach"], ["Manteau", 2242, "peach"],
    ],
  },
  {
    id: "activities",
    label: "Activités & Lieux",
    icon: 23392,
    color: "#16ad8a",
    tabColor: "#d8faeb",
    cards: [
      ["Jouer", 23392, "mint"], ["Promenade", 31839, "mint"], ["Musique", 24791, "peach"], ["Télévision", 25498, "peach"], ["Tablette", 28099, "peach"], ["Livre", 25191, "peach"],
      ["Dessiner", 8088, "mint"], ["Ballon", 3241, "peach"], ["Vélo", 6935, "peach"], ["Piscine", 30516, "peach"], ["Maison", 6964, "peach"], ["Voiture", 2339, "peach"],
      ["École / Centre", 32446, "peach"], ["Parc", 2859, "peach"], ["Magasin", 35695, "peach"], ["Médecin", 6561, "peach"], ["Douche", 32426, "mint"], ["Sport", 7010, "mint"],
      ["Pétanque", 3287, "peach"], ["Équitation", 27627, "peach"],
    ],
  },
  {
    id: "timer",
    label: "Temps & Minuteur",
    icon: 32747,
    color: "#f13d67",
    tabColor: "#ffe1e7",
    cards: [
      ["Attends un peu", 36914, "lavender"], ["Maintenant", 32747, "lavender"], ["Bientôt", 5896, "lavender"], ["Encore un peu", 37163, "lavender"], ["C’est fini", 8081, "blush"], ["Faire une pause", 27339, "mint"],
    ],
  },
  {
    id: "health",
    label: "Santé & Douleur",
    icon: 6561,
    color: "#ef476f",
    tabColor: "#ffe1e7",
    cards: [
      ["Médicament", 8359, "peach"], ["Pansement", 8331, "peach"], ["Fièvre", 32530, "blush"], ["J’ai froid", 35557, "sky"], ["Fatigué", 35537, "sky"], ["Mal à la tête", 28754, "blush"],
      ["Mal au ventre", 28765, "blush"], ["Mal à la gorge", 28762, "blush"], ["Mal aux oreilles", 2871, "blush"], ["Mal aux dents", 28757, "blush"], ["Besoin de repos", 24503, "mint"], ["Docteur", 6561, "peach"],
    ],
  },
];

const ARASAAC_IMAGE_BASE = "https://static.arasaac.org/pictograms";
const ARASAAC_FALLBACK_ID = 3220;

const state = {
  categories: loadCategories(),
  activeCategoryId: localStorage.getItem("pictos-active-category") || "social",
  sentence: [],
  editing: false,
  locked: localStorage.getItem("pictos-locked") === "true",
  lockHoldTimer: null,
  suppressNextLockClick: false,
  addCardDraft: {
    categoryId: "",
    label: "",
    speech: "",
    results: [],
    selectedPictogram: null,
    searching: false,
  },
  settings: loadSettings(),
  favorites: loadStoredList("pictos-favorites"),
  recents: loadStoredList("pictos-recents"),
  draggedCardIndex: null,
  timer: { seconds: 300, total: 300, running: false, interval: null },
  pain: Number(localStorage.getItem("pictos-pain") || 1),
  audio: null,
  audioUrl: null,
  audioContext: null,
  audioSource: null,
  speechRequestId: 0,
};

const els = {
  categoryNav: document.querySelector("#categoryNav"),
  quickActions: document.querySelector("#quickActions"),
  coreActions: document.querySelector("#coreActions"),
  categoryTitle: document.querySelector("#categoryTitle"),
  categoryHeadingIcon: document.querySelector("#categoryHeadingIcon"),
  categoryDot: document.querySelector("#categoryDot"),
  cardCount: document.querySelector("#cardCount"),
  cardsGrid: document.querySelector("#cardsGrid"),
  favoriteStrip: document.querySelector("#favoriteStrip"),
  toolPanel: document.querySelector("#toolPanel"),
  sentenceBoard: document.querySelector("#sentenceBoard"),
  sentenceText: document.querySelector("#sentenceText"),
  readButton: document.querySelector("#readButton"),
  repeatButton: document.querySelector("#repeatButton"),
  toast: document.querySelector("#toast"),
  editCardsButton: document.querySelector("#editCardsButton"),
  addCardButton: document.querySelector("#addCardButton"),
  addCategoryButton: document.querySelector("#addCategoryButton"),
  addCardDialog: document.querySelector("#addCardDialog"),
  addCardForm: document.querySelector("#addCardForm"),
  addCardCategory: document.querySelector("#addCardCategory"),
  addCardLabel: document.querySelector("#addCardLabel"),
  addCardSpeech: document.querySelector("#addCardSpeech"),
  addCardPreview: document.querySelector("#addCardPreview"),
  arasaacSearchInput: document.querySelector("#arasaacSearchInput"),
  arasaacSearchButton: document.querySelector("#arasaacSearchButton"),
  arasaacResults: document.querySelector("#arasaacResults"),
  confirmAddCard: document.querySelector("#confirmAddCard"),
  emergencyButton: document.querySelector("#emergencyButton"),
  emergencyDialog: document.querySelector("#emergencyDialog"),
  settingsDialog: document.querySelector("#settingsDialog"),
  settingsForm: document.querySelector("#settingsForm"),
  speechRate: document.querySelector("#speechRate"),
  speechRateOutput: document.querySelector("#speechRateOutput"),
  testVoiceButton: document.querySelector("#testVoiceButton"),
  exportBoardButton: document.querySelector("#exportBoardButton"),
  importBoardButton: document.querySelector("#importBoardButton"),
  importBoardInput: document.querySelector("#importBoardInput"),
  installAppButton: document.querySelector("#installAppButton"),
  calmModeButton: document.querySelector("#calmModeButton"),
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadStoredList(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return Array.isArray(saved) ? saved.filter((value) => typeof value === "string") : [];
  } catch {
    return [];
  }
}

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem("pictos-settings"));
    return {
      speechRate: clamp(Number(saved?.speechRate) || 1, 0.7, 1.3),
      calmMode: Boolean(saved?.calmMode),
    };
  } catch {
    return { speechRate: 1, calmMode: false };
  }
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function cardKey(categoryId, card) {
  return `${categoryId}:${card[1]}:${card[0]}`;
}

function findCardByKey(key) {
  for (const category of state.categories) {
    const card = category.cards.find((candidate) => cardKey(category.id, candidate) === key);
    if (card) return { category, card };
  }
  return null;
}

function persistPersonalization() {
  localStorage.setItem("pictos-favorites", JSON.stringify(state.favorites));
  localStorage.setItem("pictos-recents", JSON.stringify(state.recents));
  localStorage.setItem("pictos-settings", JSON.stringify(state.settings));
}

function loadCategories() {
  try {
    const saved = JSON.parse(localStorage.getItem("pictos-categories"));
    return Array.isArray(saved) && saved.length ? normalizeCategories(saved) : clone(DEFAULT_CATEGORIES);
  } catch {
    return clone(DEFAULT_CATEGORIES);
  }
}

function normalizeCategories(categories) {
  return categories.map((category) => {
    const builtInCategory = DEFAULT_CATEGORIES.find((candidate) => candidate.id === category.id || candidate.label === category.label);
    return {
      ...category,
      icon: normalizeCategoryIcon(category.icon, builtInCategory?.icon),
      cards: Array.isArray(category.cards)
        ? category.cards.map(([label, icon, tone, speech]) => [label, normalizePictogramId(label, icon), tone || "white", speech || ""])
        : [],
    };
  });
}

function normalizeCategoryIcon(icon, fallbackIcon) {
  const parsed = Number(icon);
  if (Number.isInteger(parsed) && parsed > 0) return parsed;
  return fallbackIcon || 6944;
}

function normalizePictogramId(label, icon) {
  const parsed = Number(icon);
  if (Number.isInteger(parsed) && parsed > 0) return parsed;
  const builtInCard = DEFAULT_CATEGORIES.flatMap((category) => category.cards).find((card) => card[0] === label);
  return builtInCard?.[1] || ARASAAC_FALLBACK_ID;
}

function pictogramUrl(id) {
  const pictogramId = Number.isInteger(Number(id)) && Number(id) > 0 ? Number(id) : ARASAAC_FALLBACK_ID;
  return `${ARASAAC_IMAGE_BASE}/${pictogramId}/${pictogramId}_500.png`;
}

function pictogramMarkup(id, label, className = "card-icon") {
  return `<img class="${className}" src="${pictogramUrl(id)}" alt="${escapeHtml(label)}" loading="lazy" decoding="async" />`;
}

function activeCategory() {
  return state.categories.find((category) => category.id === state.activeCategoryId) || state.categories[0];
}

function setActiveCategory(id) {
  state.activeCategoryId = id;
  localStorage.setItem("pictos-active-category", id);
  render();
}

function renderQuickActions() {
  els.quickActions.innerHTML = QUICK_ACTIONS.map((item) => `
    <button class="quick-action" data-tone="${item.tone}" data-label="${item.label}" type="button" aria-label="Ajouter ${item.label}">
      <span class="quick-action-icon">${pictogramMarkup(item.icon, item.label, "quick-action-picto")}</span>
      <span>${item.label}</span>
    </button>
  `).join("");
  els.quickActions.querySelectorAll(".quick-action").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.label === "Stop") stopAudio();
      addToSentence(button.dataset.label);
    });
  });
}

function renderCoreActions() {
  els.coreActions.innerHTML = CORE_ACTIONS.map((item) => `
    <button class="core-action" data-tone="${item.tone}" data-label="${escapeHtml(item.label)}" data-speech="${escapeHtml(item.speech)}" data-stops-audio="${Boolean(item.stopsAudio)}" type="button" aria-label="Ajouter ${escapeHtml(item.label)}">
      <span class="core-action-icon">${pictogramMarkup(item.icon, item.label, "core-action-picto")}</span>
      <span>${escapeHtml(item.label)}</span>
    </button>
  `).join("");
  els.coreActions.querySelectorAll(".core-action").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.stopsAudio === "true") stopAudio();
      addToSentence(button.dataset.label, button.dataset.speech);
    });
  });
}

function renderFavoriteStrip() {
  const favoriteItems = state.favorites.map(findCardByKey).filter(Boolean);
  const recentItems = state.recents.map(findCardByKey).filter(Boolean).filter(({ category, card }) => !state.favorites.includes(cardKey(category.id, card)));
  if (!favoriteItems.length && !recentItems.length) {
    els.favoriteStrip.hidden = true;
    els.favoriteStrip.innerHTML = "";
    return;
  }

  const renderMiniCards = (items, title, icon) => `
    <div class="favorite-group">
      <strong class="favorite-group-title">${icon} ${title}</strong>
      <div class="favorite-items">
        ${items.map(({ category, card }) => {
          const [label, pictogram, tone, speech] = card;
          const key = cardKey(category.id, card);
          return `<button class="favorite-item" data-favorite-key="${escapeHtml(key)}" data-tone="${tone}" type="button" aria-label="Ajouter ${escapeHtml(label)}">
            ${pictogramMarkup(pictogram, label, "favorite-picto")}<span>${escapeHtml(label)}</span>
          </button>`;
        }).join("")}
      </div>
    </div>
  `;

  els.favoriteStrip.hidden = false;
  els.favoriteStrip.innerHTML = `${favoriteItems.length ? renderMiniCards(favoriteItems, "Favoris", "⭐") : ""}${recentItems.length ? renderMiniCards(recentItems.slice(0, 6), "Récents", "🕘") : ""}`;
  els.favoriteStrip.querySelectorAll("[data-favorite-key]").forEach((button) => {
    button.addEventListener("click", () => {
      const match = findCardByKey(button.dataset.favoriteKey);
      if (match) addToSentence(match.card[0], match.card[3] || match.card[0]);
    });
  });
}

function renderCategoryNav() {
  els.categoryNav.innerHTML = state.categories.map((category) => `
    <button class="category-tab ${category.id === state.activeCategoryId ? "is-active" : ""}" style="--tab-color:${category.tabColor || "#e7edf7"}" type="button" data-category-id="${category.id}">
      <span class="category-tab-icon">${pictogramMarkup(category.icon, category.label, "category-picto")}</span>
      <span>${category.label}</span>
    </button>
  `).join("");
  els.categoryNav.querySelectorAll(".category-tab").forEach((button) => {
    button.addEventListener("click", () => setActiveCategory(button.dataset.categoryId));
  });
}

function renderHeader(category) {
  els.categoryTitle.textContent = category.label;
  els.categoryHeadingIcon.innerHTML = pictogramMarkup(category.icon, category.label, "category-heading-picto");
  els.categoryDot.style.background = category.color;
  els.categoryDot.style.setProperty("--category-color", category.color);
  els.cardCount.textContent = `${category.cards.length} cartes`;
  els.editCardsButton.textContent = state.editing ? "✅ Finir la modification" : "✏️ Modifier les cartes";
  els.editCardsButton.setAttribute("aria-pressed", String(state.editing));
}

function renderCards(category) {
  const cards = category.cards.map((card, index) => {
    const [label, icon, tone, speech] = card;
    const favorite = state.favorites.includes(cardKey(category.id, card));
    return `
      <button class="card" draggable="${state.editing}" data-tone="${tone}" data-card-index="${index}" data-label="${escapeHtml(label)}" data-speech="${escapeHtml(speech || label)}" type="button" aria-label="Ajouter ${escapeHtml(label)}">
        <span class="edit-badge" data-delete-index="${index}" role="button" aria-label="Supprimer ${escapeHtml(label)}">×</span>
        <span class="favorite-badge ${favorite ? "is-favorite" : ""}" data-favorite-index="${index}" role="button" tabindex="0" aria-label="${favorite ? "Retirer des favoris" : "Ajouter aux favoris"}">${favorite ? "★" : "☆"}</span>
        <span class="reorder-controls" aria-label="Réorganiser ${escapeHtml(label)}">
          <span class="reorder-button" data-move-index="${index}" data-move-delta="-1" role="button" tabindex="0" aria-label="Déplacer ${escapeHtml(label)} vers le haut">↑</span>
          <span class="reorder-button" data-move-index="${index}" data-move-delta="1" role="button" tabindex="0" aria-label="Déplacer ${escapeHtml(label)} vers le bas">↓</span>
        </span>
        <span class="card-icon-wrap">${pictogramMarkup(icon, label)}</span>
        <span class="card-label">${escapeHtml(label)}</span>
      </button>
    `;
  }).join("");
  const addTile = `
    <button class="card add-card-tile" type="button" id="addCardTile" aria-label="Ajouter une carte">
      <span class="card-icon-wrap"><span class="add-card-icon" aria-hidden="true">＋</span></span>
      <span class="card-label">Ajouter une carte</span>
    </button>
  `;
  els.cardsGrid.innerHTML = cards + addTile;
  els.cardsGrid.classList.toggle("editing", state.editing);
  els.cardsGrid.querySelectorAll(".card:not(.add-card-tile)").forEach((cardButton) => {
    cardButton.addEventListener("click", (event) => {
      const deleteIndex = event.target.closest("[data-delete-index]");
      const favoriteIndex = event.target.closest("[data-favorite-index]");
      const moveControl = event.target.closest("[data-move-index]");
      if (state.editing && deleteIndex) {
        event.preventDefault();
        deleteCard(Number(deleteIndex.dataset.deleteIndex));
        return;
      }
      if (state.editing && favoriteIndex) {
        event.preventDefault();
        toggleFavorite(category, Number(favoriteIndex.dataset.favoriteIndex));
        return;
      }
      if (state.editing && moveControl) {
        event.preventDefault();
        moveCard(category, Number(moveControl.dataset.moveIndex), Number(moveControl.dataset.moveDelta));
        return;
      }
      if (!state.editing) {
        cardButton.classList.add("is-selected");
        window.setTimeout(() => cardButton.classList.remove("is-selected"), 420);
        addToSentence(cardButton.dataset.label, cardButton.dataset.speech);
      }
    });
    cardButton.addEventListener("dragstart", () => {
      state.draggedCardIndex = Number(cardButton.dataset.cardIndex);
      cardButton.classList.add("is-dragging");
    });
    cardButton.addEventListener("dragend", () => {
      state.draggedCardIndex = null;
      cardButton.classList.remove("is-dragging");
    });
    cardButton.addEventListener("dragover", (event) => {
      if (!state.editing) return;
      event.preventDefault();
      cardButton.classList.add("is-drag-target");
    });
    cardButton.addEventListener("dragleave", () => cardButton.classList.remove("is-drag-target"));
    cardButton.addEventListener("drop", (event) => {
      if (!state.editing) return;
      event.preventDefault();
      cardButton.classList.remove("is-drag-target");
      reorderCard(category, state.draggedCardIndex, Number(cardButton.dataset.cardIndex));
    });
  });
  document.querySelector("#addCardTile").addEventListener("click", addCard);
}

function renderToolPanel(category) {
  els.toolPanel.innerHTML = "";
  if (category.id === "timer") renderTimerPanel();
  if (category.id === "health") renderHealthPanel();
}

function render() {
  const category = activeCategory();
  renderQuickActions();
  renderCoreActions();
  renderFavoriteStrip();
  renderCategoryNav();
  renderHeader(category);
  renderToolPanel(category);
  renderCards(category);
  updateSentence();
}

function addToSentence(label, speech = label) {
  state.sentence.push({ label, speech: speech || label });
  rememberRecent(label, speech || label);
  updateSentence();
}

function rememberRecent(label, speech) {
  const match = state.categories.flatMap((category) => category.cards.map((card) => ({ category, card }))).find(({ card }) => card[0] === label && (card[3] || card[0]) === speech);
  if (!match) return;
  const key = cardKey(match.category.id, match.card);
  state.recents = [key, ...state.recents.filter((candidate) => candidate !== key)].slice(0, 8);
  persistPersonalization();
}

function toggleFavorite(category, index) {
  const card = category.cards[index];
  if (!card) return;
  const key = cardKey(category.id, card);
  state.favorites = state.favorites.includes(key) ? state.favorites.filter((candidate) => candidate !== key) : [key, ...state.favorites].slice(0, 12);
  persistPersonalization();
  render();
  showToast(state.favorites.includes(key) ? "Ajouté aux favoris" : "Retiré des favoris");
}

function reorderCard(category, fromIndex, toIndex) {
  if (!Number.isInteger(fromIndex) || !Number.isInteger(toIndex) || fromIndex === toIndex) return;
  const [moved] = category.cards.splice(fromIndex, 1);
  category.cards.splice(toIndex, 0, moved);
  saveCategories();
  render();
  showToast("Ordre des cartes enregistré");
}

function moveCard(category, index, delta) {
  const targetIndex = index + delta;
  if (!Number.isInteger(index) || !Number.isInteger(delta) || targetIndex < 0 || targetIndex >= category.cards.length) return;
  [category.cards[index], category.cards[targetIndex]] = [category.cards[targetIndex], category.cards[index]];
  saveCategories();
  render();
  showToast("Ordre des cartes enregistré");
}

function updateSentence() {
  const hasWords = state.sentence.length > 0;
  els.sentenceBoard.classList.toggle("has-words", hasWords);
  els.repeatButton.disabled = !hasWords;
  if (!hasWords) {
    els.sentenceText.textContent = "Touche des images pour former une phrase…";
    return;
  }
  els.sentenceText.innerHTML = state.sentence.map((entry, index) => `
    <button class="sentence-chip" type="button" data-sentence-index="${index}" aria-label="Supprimer ${escapeHtml(entry.label)} de la phrase">
      ${escapeHtml(entry.label)} <span aria-hidden="true">×</span>
    </button>
  `).join("");
  els.sentenceText.querySelectorAll("[data-sentence-index]").forEach((button) => {
    button.addEventListener("click", () => {
      state.sentence.splice(Number(button.dataset.sentenceIndex), 1);
      updateSentence();
    });
  });
}

function openEmergency() {
  stopAudio();
  if (!els.emergencyDialog.open) els.emergencyDialog.showModal();
}

function closeEmergency() {
  if (els.emergencyDialog.open) els.emergencyDialog.close();
}

async function speakEmergencyText(text) {
  state.sentence = [{ label: text, speech: text }];
  updateSentence();
  closeEmergency();
  await speakText(text);
}

const PIPER_MODEL_URL = "https://huggingface.co/rhasspy/piper-voices/resolve/main/fr/fr_FR/siwis/medium/fr_FR-siwis-medium.onnx?download=true";
const PIPER_CONFIG_URL = "https://huggingface.co/rhasspy/piper-voices/resolve/main/fr/fr_FR/siwis/medium/fr_FR-siwis-medium.onnx.json?download=true";
const PIPER_TIMEOUT_MS = 12000;
let piperEnginePromise = null;
let deferredInstallPrompt = null;

async function speakSentence() {
  if (!state.sentence.length) return showToast("Choisis d’abord une image");
  const text = state.sentence.map((entry) => entry.speech).join(" ");
  await speakText(text);
}

async function speakText(text) {
  stopAudio();
  const requestId = state.speechRequestId;
  setReadButtonLoading(true);

  try {
    await withTimeout(speakWithPiper(text, requestId), PIPER_TIMEOUT_MS);
    showToast("Voix française locale");
  } catch (error) {
    if (requestId !== state.speechRequestId) return;
    console.warn("Piper indisponible, recherche d’une voix française de secours.", error);
    stopAudio();
    const frenchVoice = await waitForFrenchBrowserVoice();
    if (frenchVoice) {
      speakNativeSentence(text, frenchVoice);
      showToast(`Voix française de secours : ${frenchVoice.name}`);
    } else {
      showToast("Aucune voix française disponible sur cette tablette");
    }
  } finally {
    setReadButtonLoading(false);
  }
}

function withTimeout(promise, milliseconds) {
  let timeoutId;
  const timeout = new Promise((_, reject) => {
    timeoutId = window.setTimeout(() => reject(new Error("Le chargement de Piper a dépassé le délai prévu")), milliseconds);
  });
  return Promise.race([promise, timeout]).finally(() => window.clearTimeout(timeoutId));
}

function getPiperEngine() {
  if (!piperEnginePromise) {
    if (!window.Piper) return Promise.reject(new Error("Piper n’est pas chargé"));
    piperEnginePromise = window.Piper.createEngine(PIPER_MODEL_URL, PIPER_CONFIG_URL).catch((error) => {
      piperEnginePromise = null;
      throw error;
    });
  }
  return piperEnginePromise;
}

async function speakWithPiper(text, requestId) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  const audioContext = AudioContextClass ? new AudioContextClass() : null;
  if (audioContext) {
    state.audioContext = audioContext;
    await audioContext.resume();
  }

  const engine = await getPiperEngine();
  ensureSpeechRequest(requestId, audioContext);
  const samples = await engine.speak(text, { lengthScale: 1 / state.settings.speechRate });
  ensureSpeechRequest(requestId, audioContext);

  if (audioContext) {
    const buffer = audioContext.createBuffer(1, samples.length, engine.sampleRate);
    buffer.getChannelData(0).set(samples);
    const source = audioContext.createBufferSource();
    source.buffer = buffer;
    source.connect(audioContext.destination);
    source.addEventListener("ended", stopAudio, { once: true });
    state.audioSource = source;
    source.start();
    return;
  }

  const audioUrl = URL.createObjectURL(window.Piper.toWav(samples, engine.sampleRate));
  const audio = new Audio(audioUrl);
  state.audio = audio;
  state.audioUrl = audioUrl;
  audio.addEventListener("ended", stopAudio, { once: true });
  await audio.play();
}

function ensureSpeechRequest(requestId, audioContext) {
  if (requestId === state.speechRequestId) return;
  if (audioContext) audioContext.close().catch(() => {});
  throw new Error("Lecture vocale annulée");
}

function getFrenchBrowserVoice() {
  if (!("speechSynthesis" in window)) return null;
  const frenchVoices = window.speechSynthesis
    .getVoices()
    .filter((voice) => /^fr(?:[-_]|$)/i.test(voice.lang));
  if (!frenchVoices.length) return null;

  // Prefer known French female voices, then stay strictly within the French
  // language pack instead of accidentally selecting an English system voice.
  return frenchVoices.find((voice) => /am[ée]lie|audrey|marie|sophie|virginie|julie|claire|femme|female/i.test(voice.name)) || frenchVoices[0];
}

function waitForFrenchBrowserVoice() {
  const currentVoice = getFrenchBrowserVoice();
  if (currentVoice) return Promise.resolve(currentVoice);
  if (!("speechSynthesis" in window)) return Promise.resolve(null);

  return new Promise((resolve) => {
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      window.speechSynthesis.removeEventListener("voiceschanged", finish);
      resolve(getFrenchBrowserVoice());
    };

    window.speechSynthesis.addEventListener("voiceschanged", finish, { once: true });
    window.speechSynthesis.getVoices();
    window.setTimeout(finish, 1800);
  });
}

function speakNativeSentence(text, voice = null) {
  if (!("speechSynthesis" in window)) return showToast("Aucune lecture vocale n’est disponible ici");
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = voice?.lang || "fr-FR";
  if (voice) utterance.voice = voice;
  utterance.rate = state.settings.speechRate;
  window.speechSynthesis.speak(utterance);
}

function stopAudio() {
  state.speechRequestId += 1;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  if (state.audioSource) {
    try { state.audioSource.stop(); } catch {
      // The source may already have ended.
    }
  }
  state.audioSource = null;
  if (state.audioContext) {
    state.audioContext.close().catch(() => {});
    state.audioContext = null;
  }
  if (state.audio) {
    state.audio.pause();
    state.audio.currentTime = 0;
  }
  if (state.audioUrl) URL.revokeObjectURL(state.audioUrl);
  state.audio = null;
  state.audioUrl = null;
  if (els.readButton) setReadButtonLoading(false);
}

function setReadButtonLoading(isLoading) {
  els.readButton.disabled = isLoading;
  els.readButton.setAttribute("aria-busy", String(isLoading));
  els.readButton.querySelector(".control-icon").textContent = isLoading ? "⏳" : "🔊";
  els.readButton.querySelector("span:last-child").textContent = isLoading ? "Préparation…" : "Lire";
}

function syncLockButton() {
  const button = document.querySelector("#lockButton");
  if (!button) return;
  button.textContent = state.locked ? "🔒" : "🔓";
  button.setAttribute("aria-pressed", String(state.locked));
  button.setAttribute("aria-label", state.locked ? "Déverrouiller : maintenir le cadenas 3 secondes" : "Verrouiller les commandes");
  button.title = state.locked ? "Maintenir 3 secondes pour déverrouiller" : "Verrouiller les commandes";
  button.classList.toggle("is-locked", state.locked);
  document.body.classList.toggle("locked-mode", state.locked);
}

function setLockState(locked) {
  cancelUnlockHold();
  state.locked = locked;
  localStorage.setItem("pictos-locked", String(locked));
  if (locked) state.editing = false;
  syncLockButton();
  render();
}

function cancelUnlockHold() {
  if (state.lockHoldTimer) window.clearTimeout(state.lockHoldTimer);
  state.lockHoldTimer = null;
  document.querySelector("#lockButton")?.classList.remove("is-holding");
}

function beginUnlockHold(event) {
  if (!state.locked) return;
  if (event.type === "keydown" && event.repeat) return;
  event.preventDefault();
  cancelUnlockHold();
  event.currentTarget.classList.add("is-holding");
  showToast("Maintiens le cadenas 3 secondes pour déverrouiller");
  state.lockHoldTimer = window.setTimeout(() => {
    state.suppressNextLockClick = true;
    setLockState(false);
    showToast("Commandes déverrouillées");
  }, 3000);
}

function deleteCard(index) {
  const category = activeCategory();
  const deleted = category.cards.splice(index, 1);
  saveCategories();
  render();
  showToast(`${deleted[0]?.[0] || "Carte"} supprimé(e)`);
}

function addCard() {
  if (state.locked) return showToast("Les commandes sont verrouillées");
  openAddCardDialog();
}

function openAddCardDialog() {
  if (state.locked) return showToast("Les commandes sont verrouillées");
  const draft = state.addCardDraft;
  draft.categoryId = activeCategory().id;
  draft.label = "";
  draft.speech = "";
  draft.results = [];
  draft.selectedPictogram = null;
  draft.searching = false;
  els.addCardCategory.innerHTML = "";
  state.categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category.id;
    option.textContent = category.label;
    option.selected = category.id === draft.categoryId;
    els.addCardCategory.append(option);
  });
  els.addCardLabel.value = "";
  els.addCardSpeech.value = "";
  els.arasaacSearchInput.value = "";
  renderArasaacResults();
  renderAddCardPreview();
  els.addCardDialog.showModal();
  window.setTimeout(() => els.addCardLabel.focus(), 0);
}

function closeAddCardDialog() {
  if (els.addCardDialog.open) els.addCardDialog.close();
}

function renderAddCardPreview() {
  const pictogram = state.addCardDraft.selectedPictogram;
  if (!pictogram) {
    els.addCardPreview.innerHTML = '<span class="preview-placeholder">Aperçu du pictogramme</span>';
    els.confirmAddCard.disabled = true;
    return;
  }
  els.addCardPreview.innerHTML = `${pictogramMarkup(pictogram._id, pictogramLabel(pictogram), "add-card-preview-image")}<span class="preview-caption">${escapeHtml(pictogramLabel(pictogram))}</span>`;
  els.confirmAddCard.disabled = !els.addCardLabel.value.trim();
}

function pictogramLabel(pictogram) {
  return pictogram?.keywords?.find((keyword) => keyword?.keyword)?.keyword || `Pictogramme ${pictogram?._id || "ARASAAC"}`;
}

function renderArasaacResults() {
  const results = state.addCardDraft.results;
  if (!results.length) {
    els.arasaacResults.innerHTML = '<p class="search-empty">Les résultats ARASAAC apparaîtront ici.</p>';
    return;
  }
  els.arasaacResults.innerHTML = results.map((pictogram) => {
    const selected = state.addCardDraft.selectedPictogram?._id === pictogram._id;
    const label = pictogramLabel(pictogram);
    return `<button class="arasaac-result ${selected ? "is-selected" : ""}" type="button" role="option" aria-selected="${selected}" data-pictogram-id="${pictogram._id}">
      ${pictogramMarkup(pictogram._id, label, "arasaac-result-image")}
      <span>${escapeHtml(label)}</span>
    </button>`;
  }).join("");
  els.arasaacResults.querySelectorAll("[data-pictogram-id]").forEach((button) => {
    button.addEventListener("click", () => {
      state.addCardDraft.selectedPictogram = results.find((pictogram) => String(pictogram._id) === button.dataset.pictogramId) || null;
      renderArasaacResults();
      renderAddCardPreview();
    });
  });
}

async function searchArasaac() {
  if (state.locked) return showToast("Les commandes sont verrouillées");
  const term = els.arasaacSearchInput.value.trim() || els.addCardLabel.value.trim();
  if (!term) {
    showToast("Écris d’abord le nom de la carte");
    els.addCardLabel.focus();
    return;
  }
  state.addCardDraft.searching = true;
  els.arasaacSearchButton.disabled = true;
  els.arasaacResults.innerHTML = '<p class="search-empty">Recherche des pictogrammes ARASAAC…</p>';
  try {
    const response = await fetch(`/api/arasaac?q=${encodeURIComponent(term)}`, { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Recherche ARASAAC impossible");
    const results = await response.json();
    state.addCardDraft.results = Array.isArray(results) ? results.slice(0, 12) : [];
    state.addCardDraft.selectedPictogram = state.addCardDraft.results[0] || null;
    renderArasaacResults();
    renderAddCardPreview();
    if (!state.addCardDraft.results.length) showToast("Aucun pictogramme ARASAAC trouvé");
    else showToast("Pictogramme ARASAAC trouvé · tu peux en choisir un autre");
  } catch (error) {
    console.warn("ARASAAC search unavailable", error);
    state.addCardDraft.results = [];
    renderArasaacResults();
    showToast("Recherche ARASAAC indisponible");
  } finally {
    state.addCardDraft.searching = false;
    els.arasaacSearchButton.disabled = false;
  }
}

function confirmAddCard(event) {
  event.preventDefault();
  if (state.locked) return showToast("Les commandes sont verrouillées");
  const label = els.addCardLabel.value.trim();
  const pictogram = state.addCardDraft.selectedPictogram;
  if (!label) return showToast("Le nom de la carte est obligatoire");
  if (!pictogram) return showToast("Choisis un pictogramme ARASAAC");
  const category = state.categories.find((candidate) => candidate.id === els.addCardCategory.value);
  if (!category) return showToast("Choisis une catégorie");
  category.cards.push([label, pictogram._id, "white", els.addCardSpeech.value.trim()]);
  state.activeCategoryId = category.id;
  saveCategories();
  closeAddCardDialog();
  render();
  showToast("Carte ajoutée avec son pictogramme ARASAAC");
}

function addCategory() {
  if (state.locked) return showToast("Les commandes sont verrouillées");
  const label = window.prompt("Nom de la nouvelle catégorie :");
  if (!label?.trim()) return;
  const id = `custom-${Date.now()}`;
  state.categories.push({ id, label: label.trim(), icon: 6944, color: "#6e75e8", tabColor: "#e7e9ff", cards: [] });
  state.activeCategoryId = id;
  saveCategories();
  render();
  showToast("Catégorie ajoutée");
}

function saveCategories() {
  localStorage.setItem("pictos-categories", JSON.stringify(state.categories));
}

function saveApp() {
  saveCategories();
  localStorage.setItem("pictos-pain", String(state.pain));
  localStorage.setItem("pictos-active-category", state.activeCategoryId);
  persistPersonalization();
  showToast("Préférences enregistrées sur cette tablette");
}

function updateSpeechRateUI() {
  const rate = state.settings.speechRate;
  els.speechRate.value = String(rate);
  els.speechRateOutput.textContent = `${rate.toFixed(2).replace(".", ",")}×`;
}

function applyComfortMode() {
  document.body.classList.toggle("calm-mode", state.settings.calmMode);
  if (!els.calmModeButton) return;
  els.calmModeButton.textContent = state.settings.calmMode ? "🌿 Mode calme : activé" : "🌿 Mode calme : désactivé";
  els.calmModeButton.setAttribute("aria-pressed", String(state.settings.calmMode));
}

function toggleCalmMode() {
  state.settings.calmMode = !state.settings.calmMode;
  persistPersonalization();
  applyComfortMode();
  showToast(state.settings.calmMode ? "Mode calme activé" : "Mode calme désactivé");
}

function openSettings() {
  updateSpeechRateUI();
  els.settingsDialog.showModal();
}

function closeSettings() {
  if (els.settingsDialog.open) els.settingsDialog.close();
}

async function testVoice() {
  const text = state.sentence.length ? state.sentence.map((entry) => entry.speech).join(" ") : "Bonjour, je peux parler avec mes pictogrammes.";
  await speakText(text);
}

function exportBoard() {
  const snapshot = {
    version: 2,
    exportedAt: new Date().toISOString(),
    categories: state.categories,
    activeCategoryId: state.activeCategoryId,
    pain: state.pain,
    favorites: state.favorites,
    recents: state.recents,
    settings: state.settings,
  };
  const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `pictos-faciles-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
  showToast("Planche exportée");
}

function importBoardFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    try {
      const snapshot = JSON.parse(String(reader.result || ""));
      if (!Array.isArray(snapshot.categories) || !snapshot.categories.length) throw new Error("Planche invalide");
      state.categories = normalizeCategories(snapshot.categories);
      state.activeCategoryId = state.categories.some((category) => category.id === snapshot.activeCategoryId) ? snapshot.activeCategoryId : state.categories[0].id;
      state.pain = clamp(Number(snapshot.pain) || 1, 0, 10);
      state.favorites = Array.isArray(snapshot.favorites) ? snapshot.favorites.filter((value) => typeof value === "string") : [];
      state.recents = Array.isArray(snapshot.recents) ? snapshot.recents.filter((value) => typeof value === "string") : [];
      state.settings = {
        speechRate: clamp(Number(snapshot.settings?.speechRate) || 1, 0.7, 1.3),
        calmMode: Boolean(snapshot.settings?.calmMode),
      };
      saveCategories();
      persistPersonalization();
      render();
      updateSpeechRateUI();
      applyComfortMode();
      showToast("Planche importée");
    } catch (error) {
      console.warn("Import de planche impossible", error);
      showToast("Ce fichier ne contient pas une planche valide");
    }
  });
  reader.readAsText(file);
}

async function installApp() {
  if (!deferredInstallPrompt) {
    showToast("Dans le menu du navigateur, choisis « Ajouter à l’écran d’accueil »");
    return;
  }
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  els.installAppButton.disabled = true;
  showToast("Pictos Faciles peut maintenant être ouvert en plein écran");
}

function renderTimerPanel() {
  const percent = state.timer.total ? (state.timer.seconds / state.timer.total) * 100 : 0;
  const time = formatTime(state.timer.seconds);
  els.toolPanel.innerHTML = `
    <div class="timer-panel">
      <div class="timer-panel-top">
        <h2 class="tool-title">⏱️ Minuteur visuel</h2>
        <button class="back-to-categories" type="button" data-back="true">← Retour aux catégories</button>
      </div>
      <div class="timer-layout">
        <div class="timer-ring" style="--timer-percent:${percent}%" aria-label="${time} restantes">
          <div class="timer-ring-content">
            <span class="timer-value">${time}</span>
            <span class="timer-subtext">sur ${formatTime(state.timer.total)}</span>
            <span class="timer-status">${state.timer.running ? "EN COURS" : state.timer.seconds === 0 ? "TERMINÉ" : "PRÊT"}</span>
          </div>
        </div>
        <div class="timer-controls">
          <div class="timer-after"><span aria-hidden="true">⏱️</span><strong>Après le minuteur :</strong><span>Aucun</span></div>
          <div class="timer-presets">
            ${[300, 900, 1800, 3600, 7200, 10800].map((seconds) => `<button type="button" data-timer-seconds="${seconds}" class="${state.timer.total === seconds ? "is-selected" : ""}">${formatDuration(seconds)}</button>`).join("")}
          </div>
          <div class="timer-adjust"><button type="button" data-adjust="-60">− 1 min</button><button type="button" data-adjust="60">＋ 1 min</button></div>
          <div class="timer-bottom-actions"><button class="timer-start" type="button" data-timer-toggle>${state.timer.running ? "❚❚ Pause" : "▶ Démarrer"}</button><button class="timer-reset" type="button" data-timer-reset>↻ Zéro</button></div>
        </div>
      </div>
    </div>
  `;
  els.toolPanel.querySelectorAll("[data-timer-seconds]").forEach((button) => button.addEventListener("click", () => setTimer(Number(button.dataset.timerSeconds))));
  els.toolPanel.querySelectorAll("[data-adjust]").forEach((button) => button.addEventListener("click", () => adjustTimer(Number(button.dataset.adjust))));
  els.toolPanel.querySelector("[data-timer-toggle]").addEventListener("click", toggleTimer);
  els.toolPanel.querySelector("[data-timer-reset]").addEventListener("click", resetTimer);
  els.toolPanel.querySelector("[data-back]").addEventListener("click", () => setActiveCategory("social"));
}

function renderHealthPanel() {
  const pain = state.pain;
  const face = pain <= 2 ? "🙂" : pain <= 4 ? "😕" : pain <= 6 ? "😣" : pain <= 8 ? "😖" : "😭";
  const caption = pain <= 2 ? "Très légère douleur" : pain <= 4 ? "Douleur légère" : pain <= 6 ? "Douleur moyenne" : pain <= 8 ? "Douleur forte" : "Douleur très forte";
  els.toolPanel.innerHTML = `
    <div class="health-panel">
      <div class="health-summary">
        <div class="health-face" aria-hidden="true">${face}</div>
        <div><div class="health-level">${pain} <small>/ 10</small></div><div class="health-caption">${caption}</div></div>
        <button class="pain-readout" type="button" data-say-pain>🗣️ Dire : Douleur ${pain} / 10</button>
      </div>
      <div class="pain-slider-row">
        <div><input class="pain-slider" id="painSlider" type="range" min="0" max="10" value="${pain}" aria-label="Niveau de douleur sur 10" /><div class="pain-scale"><span>Pas mal</span><span>Très mal</span></div></div>
        <button class="secondary-action" type="button" data-say-pain>Dire ma douleur</button>
      </div>
      <div class="health-link"><div><strong>📘 SantéBD — Expliquer un soin ou un examen en BD</strong><span>Bandes dessinées faciles à lire et à comprendre.</span></div><button class="primary-action" type="button" data-healthbd>Ouvrir SantéBD ici</button></div>
    </div>
  `;
  els.toolPanel.querySelector("#painSlider").addEventListener("input", (event) => {
    state.pain = Number(event.target.value);
    renderToolPanel(activeCategory());
  });
  els.toolPanel.querySelectorAll("[data-say-pain]").forEach((button) => button.addEventListener("click", () => addToSentence(`Douleur ${state.pain} sur 10`)));
  els.toolPanel.querySelector("[data-healthbd]").addEventListener("click", () => showToast("SantéBD peut être relié ici à votre ressource préférée"));
}

function setTimer(seconds) {
  state.timer.total = Math.max(60, seconds);
  state.timer.seconds = state.timer.total;
  state.timer.running = false;
  stopTimerInterval();
  renderToolPanel(activeCategory());
}

function adjustTimer(delta) {
  state.timer.total = Math.max(60, state.timer.total + delta);
  state.timer.seconds = Math.min(state.timer.total, Math.max(0, state.timer.seconds + delta));
  renderToolPanel(activeCategory());
}

function toggleTimer() {
  if (state.timer.seconds === 0) state.timer.seconds = state.timer.total;
  state.timer.running = !state.timer.running;
  if (state.timer.running) {
    stopTimerInterval();
    state.timer.interval = window.setInterval(() => {
      if (state.timer.seconds <= 0) {
        state.timer.running = false;
        stopTimerInterval();
        showToast("Le minuteur est terminé");
      } else {
        state.timer.seconds -= 1;
      }
      renderToolPanel(activeCategory());
    }, 1000);
  } else stopTimerInterval();
  renderToolPanel(activeCategory());
}

function resetTimer() {
  state.timer.running = false;
  stopTimerInterval();
  state.timer.seconds = state.timer.total;
  renderToolPanel(activeCategory());
}

function stopTimerInterval() {
  if (state.timer.interval) window.clearInterval(state.timer.interval);
  state.timer.interval = null;
}

function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return hours ? `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}` : `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function formatDuration(seconds) {
  if (seconds < 3600) return `${seconds / 60} min`;
  return `${seconds / 3600} h`;
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("is-visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => els.toast.classList.remove("is-visible"), 2600);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));
}

document.querySelector("#readButton").addEventListener("click", speakSentence);
els.repeatButton.addEventListener("click", speakSentence);
document.querySelector("#undoButton").addEventListener("click", () => { state.sentence.pop(); updateSentence(); });
document.querySelector("#clearButton").addEventListener("click", () => { state.sentence = []; updateSentence(); });
document.querySelector("#saveButton").addEventListener("click", saveApp);
document.querySelector("#editCardsButton").addEventListener("click", () => { if (!state.locked) { state.editing = !state.editing; render(); } });
document.querySelector("#editShortcut").addEventListener("click", () => { if (!state.locked) { state.editing = !state.editing; render(); } });
document.querySelector("#addCardButton").addEventListener("click", addCard);
document.querySelector("#addCategoryButton").addEventListener("click", addCategory);
document.querySelector("#addCardForm").addEventListener("submit", confirmAddCard);
document.querySelector("#closeAddCardDialog").addEventListener("click", closeAddCardDialog);
document.querySelector("#cancelAddCard").addEventListener("click", closeAddCardDialog);
document.querySelector("#arasaacSearchButton").addEventListener("click", searchArasaac);
document.querySelector("#arasaacSearchInput").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    searchArasaac();
  }
});
document.querySelector("#addCardLabel").addEventListener("input", () => {
  state.addCardDraft.label = els.addCardLabel.value;
  renderAddCardPreview();
});
document.querySelector("#addCardSpeech").addEventListener("input", () => {
  state.addCardDraft.speech = els.addCardSpeech.value;
});
document.querySelector("#addCardCategory").addEventListener("change", () => {
  state.addCardDraft.categoryId = els.addCardCategory.value;
});
document.querySelector("#addCardDialog").addEventListener("click", (event) => {
  if (event.target === els.addCardDialog) closeAddCardDialog();
});
document.querySelector("#healthShortcut").addEventListener("click", () => setActiveCategory("health"));
document.querySelector("#timerShortcut").addEventListener("click", () => setActiveCategory("timer"));
document.querySelector("#settingsButton").addEventListener("click", openSettings);
document.querySelector("#closeSettingsDialog").addEventListener("click", closeSettings);
document.querySelector("#closeSettingsAction").addEventListener("click", closeSettings);
document.querySelector("#settingsDialog").addEventListener("click", (event) => {
  if (event.target === els.settingsDialog) closeSettings();
});
document.querySelector("#speechRate").addEventListener("input", (event) => {
  state.settings.speechRate = clamp(Number(event.target.value), 0.7, 1.3);
  updateSpeechRateUI();
  persistPersonalization();
});
document.querySelector("#testVoiceButton").addEventListener("click", testVoice);
document.querySelector("#exportBoardButton").addEventListener("click", exportBoard);
document.querySelector("#importBoardButton").addEventListener("click", () => els.importBoardInput.click());
document.querySelector("#importBoardInput").addEventListener("change", (event) => {
  importBoardFile(event.target.files?.[0]);
  event.target.value = "";
});
document.querySelector("#installAppButton").addEventListener("click", installApp);
els.emergencyButton.addEventListener("click", openEmergency);
document.querySelector("#closeEmergencyDialog").addEventListener("click", closeEmergency);
document.querySelector("#emergencyGrid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-emergency-text]");
  if (button) speakEmergencyText(button.dataset.emergencyText);
});
els.emergencyDialog.addEventListener("click", (event) => {
  if (event.target === els.emergencyDialog) closeEmergency();
});
els.calmModeButton.addEventListener("click", toggleCalmMode);
const lockButton = document.querySelector("#lockButton");
lockButton.addEventListener("click", () => {
  if (state.suppressNextLockClick) {
    state.suppressNextLockClick = false;
    return;
  }
  if (!state.locked) {
    setLockState(true);
    showToast("Commandes verrouillées");
  }
});
lockButton.addEventListener("pointerdown", beginUnlockHold);
lockButton.addEventListener("pointerup", cancelUnlockHold);
lockButton.addEventListener("pointercancel", cancelUnlockHold);
lockButton.addEventListener("pointerleave", cancelUnlockHold);
lockButton.addEventListener("keydown", (event) => {
  if (event.key === " " || event.key === "Enter") beginUnlockHold(event);
});
lockButton.addEventListener("keyup", cancelUnlockHold);
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
});
window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  showToast("Application installée sur la tablette");
});

syncLockButton();
updateSpeechRateUI();
applyComfortMode();
render();
