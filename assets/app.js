const QUICK_ACTIONS = [
  { label: "Oui", icon: 5584, tone: "mint" },
  { label: "Non", icon: 5526, tone: "blush" },
  { label: "Je veux", icon: 5441, tone: "mint" },
  { label: "Je ne veux pas", icon: 5525, tone: "blush" },
  { label: "Aide-moi", icon: 7171, tone: "lavender" },
  { label: "Stop", icon: 8289, tone: "blush" },
  { label: "Encore", icon: 32753, tone: "sky" },
  { label: "Toilettes", icon: 5921, tone: "peach" },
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
  timer: { seconds: 300, total: 300, running: false, interval: null },
  pain: Number(localStorage.getItem("pictos-pain") || 1),
  audio: null,
  audioUrl: null,
  audioContext: null,
  audioSource: null,
};

const els = {
  categoryNav: document.querySelector("#categoryNav"),
  quickActions: document.querySelector("#quickActions"),
  categoryTitle: document.querySelector("#categoryTitle"),
  categoryHeadingIcon: document.querySelector("#categoryHeadingIcon"),
  categoryDot: document.querySelector("#categoryDot"),
  cardCount: document.querySelector("#cardCount"),
  cardsGrid: document.querySelector("#cardsGrid"),
  toolPanel: document.querySelector("#toolPanel"),
  sentenceBoard: document.querySelector("#sentenceBoard"),
  sentenceText: document.querySelector("#sentenceText"),
  readButton: document.querySelector("#readButton"),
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
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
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
    button.addEventListener("click", () => addToSentence(button.dataset.label));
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
    return `
      <button class="card" data-tone="${tone}" data-card-index="${index}" data-label="${escapeHtml(label)}" data-speech="${escapeHtml(speech || label)}" type="button" aria-label="Ajouter ${escapeHtml(label)}">
        <span class="edit-badge" data-delete-index="${index}" role="button" aria-label="Supprimer ${escapeHtml(label)}">×</span>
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
      if (state.editing && deleteIndex) {
        event.preventDefault();
        deleteCard(Number(deleteIndex.dataset.deleteIndex));
        return;
      }
      if (!state.editing) {
        cardButton.classList.add("is-selected");
        window.setTimeout(() => cardButton.classList.remove("is-selected"), 420);
        addToSentence(cardButton.dataset.label, cardButton.dataset.speech);
      }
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
  renderCategoryNav();
  renderHeader(category);
  renderToolPanel(category);
  renderCards(category);
  updateSentence();
}

function addToSentence(label, speech = label) {
  if (state.locked) return showToast("Les commandes sont verrouillées");
  state.sentence.push({ label, speech: speech || label });
  updateSentence();
}

function updateSentence() {
  const hasWords = state.sentence.length > 0;
  els.sentenceBoard.classList.toggle("has-words", hasWords);
  els.sentenceText.textContent = hasWords ? state.sentence.map((entry) => entry.label).join("  ·  ") : "Touche des images pour former une phrase…";
}

const PIPER_MODEL_URL = "https://huggingface.co/rhasspy/piper-voices/resolve/main/fr/fr_FR/siwis/medium/fr_FR-siwis-medium.onnx?download=true";
const PIPER_CONFIG_URL = "https://huggingface.co/rhasspy/piper-voices/resolve/main/fr/fr_FR/siwis/medium/fr_FR-siwis-medium.onnx.json?download=true";
let piperEnginePromise = null;

async function speakSentence() {
  if (!state.sentence.length) return showToast("Choisis d’abord une image");
  stopAudio();
  const text = state.sentence.map((entry) => entry.speech).join(" ");
  setReadButtonLoading(true);

  try {
    await speakWithPiper(text);
    showToast("Voix française locale");
  } catch (error) {
    console.warn("Piper indisponible, recherche d’une voix française de secours.", error);
    stopAudio();
    const frenchVoice = await waitForFrenchBrowserVoice();
    if (frenchVoice) {
      speakNativeSentence(text, frenchVoice);
      showToast(`Voix française : ${frenchVoice.name}`);
    } else {
      showToast("La voix française locale n’est pas encore prête");
    }
  } finally {
    setReadButtonLoading(false);
  }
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

async function speakWithPiper(text) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  const audioContext = AudioContextClass ? new AudioContextClass() : null;
  if (audioContext) {
    state.audioContext = audioContext;
    await audioContext.resume();
  }

  const engine = await getPiperEngine();
  const samples = await engine.speak(text, { lengthScale: 0.96 });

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

function getFrenchBrowserVoice() {
  if (!("speechSynthesis" in window)) return null;
  const frenchVoices = window.speechSynthesis
    .getVoices()
    .filter((voice) => /^fr[-_]fr$/i.test(voice.lang));
  if (!frenchVoices.length) return null;

  // Do not trust a generic first voice: some browsers expose an English voice
  // with an incorrect language label. Amélie is the usual French female voice
  // on iPad; the other names cover common French voice packs.
  return frenchVoices.find((voice) => /am[ée]lie|audrey|marie|sophie|virginie|julie|claire|femme|female/i.test(voice.name)) || null;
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
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}

function stopAudio() {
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
  showToast("Préférences enregistrées sur cette tablette");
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
document.querySelector("#settingsButton").addEventListener("click", () => showToast("Réglages : utilisez Enregistrer pour conserver les choix"));

syncLockButton();
render();
