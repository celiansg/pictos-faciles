const QUICK_ACTIONS = [
  { label: "Oui", icon: "✓", tone: "mint" },
  { label: "Non", icon: "✕", tone: "blush" },
  { label: "Je veux", icon: "🤲", tone: "mint" },
  { label: "Je ne veux pas", icon: "🚫", tone: "blush" },
  { label: "Aide-moi", icon: "🆘", tone: "lavender" },
  { label: "Stop", icon: "🛑", tone: "blush" },
  { label: "Encore", icon: "🔄", tone: "sky" },
  { label: "Toilettes", icon: "🚻", tone: "peach" },
];

const DEFAULT_CATEGORIES = [
  {
    id: "social",
    label: "Mots-outils & Social",
    icon: "💬",
    color: "#5c64e9",
    tabColor: "#e1e9ff",
    cards: [
      ["Je / Moi", "🙋", "lemon"], ["Toi", "👉", "lemon"], ["Il / Elle", "🧑‍🤝‍🧑", "lemon"], ["Nous", "👫", "lemon"], ["Bonjour", "👋", "lavender"], ["Au revoir", "👋", "lavender"],
      ["Merci", "🙏", "lavender"], ["S’il te plaît", "🤲", "lavender"], ["Pardon", "🙇", "lavender"], ["Bravo", "🎉", "lavender"], ["C’est fini", "🏁", "mint"], ["Quoi ?", "❓", "sky"],
      ["Qui ?", "🧍❓", "sky"], ["Pourquoi ?", "🤔", "sky"], ["Où ?", "📍", "sky"], ["Quand ?", "⏰", "sky"], ["Avec", "➕", "white"], ["Sans", "🚫", "white"],
      ["Plus", "➕", "sky"], ["Moins", "➖", "sky"], ["Grand", "↕️", "sky"], ["Petit", "↕️", "sky"],
    ],
  },
  {
    id: "food",
    label: "Manger & Boire",
    icon: "🍽️",
    color: "#ff7b28",
    tabColor: "#ffefd9",
    cards: [
      ["Manger", "🍽️", "mint"], ["Boire", "🥤", "mint"], ["Verre d’eau", "🚰", "peach"], ["Coca-Cola", "🥤", "peach"], ["Café", "☕", "peach"], ["Jus de fruit", "🍹", "peach"],
      ["Lait", "🥛", "peach"], ["Chocolat", "🍫", "peach"], ["Pain", "🥖", "peach"], ["Pain de mie", "🍞", "peach"], ["Beurre", "🧈", "peach"], ["Confiture", "🍯", "peach"],
      ["Gâteau", "🍰", "peach"], ["Fruit", "🍎", "peach"], ["Pomme", "🍎", "peach"], ["Banane", "🍌", "peach"], ["Yaourt", "🥣", "peach"], ["Fromage", "🧀", "peach"],
      ["Viande", "🥩", "peach"], ["Poulet", "🍗", "peach"], ["Poisson", "🐟", "peach"], ["Pâtes", "🍝", "peach"], ["Riz", "🍚", "peach"], ["Légumes", "🥦", "peach"], ["Soupe", "🍲", "peach"],
      ["C’est chaud", "🥵", "sky"], ["C’est froid", "🧊", "sky"], ["C’est bon", "😋", "sky"],
    ],
  },
  {
    id: "emotions",
    label: "Émotions & Corps",
    icon: "😊",
    color: "#f6a600",
    tabColor: "#fff3c9",
    cards: [
      ["Content", "😀", "sky"], ["Triste", "☹️", "sky"], ["En colère", "😠", "blush"], ["J’ai peur", "😨", "sky"], ["Fatigué", "😮‍💨", "sky"], ["J’ai mal", "🤕", "blush"],
      ["Malade", "🤒", "blush"], ["Dormir", "😴", "mint"], ["Câlin", "🫂", "lavender"], ["Calme", "😌", "sky"], ["Trop de bruit", "🔊", "blush"], ["Tête", "🙂", "peach"],
      ["Ventre", "🫃", "peach"], ["Dents", "🦷", "peach"], ["Laver les mains", "🧼", "mint"], ["S’habiller", "🧍", "mint"], ["Chaussures", "👠", "peach"], ["Manteau", "🧥", "peach"],
    ],
  },
  {
    id: "activities",
    label: "Activités & Lieux",
    icon: "🏃",
    color: "#16ad8a",
    tabColor: "#d8faeb",
    cards: [
      ["Jouer", "🧩", "mint"], ["Promenade", "🌳", "mint"], ["Musique", "🎵", "peach"], ["Télévision", "📺", "peach"], ["Tablette", "📱", "peach"], ["Livre", "📖", "peach"],
      ["Dessiner", "✍️", "mint"], ["Ballon", "🏐", "peach"], ["Vélo", "🚲", "peach"], ["Piscine", "🏊", "peach"], ["Maison", "🏠", "peach"], ["Voiture", "🚗", "peach"],
      ["École / Centre", "🏫", "peach"], ["Parc", "🛝", "peach"], ["Magasin", "🏪", "peach"], ["Médecin", "🩺", "peach"], ["Douche", "🚿", "mint"], ["Sport", "⚽", "mint"],
      ["Pétanque", "🟡", "peach"], ["Équitation", "🐎", "peach"],
    ],
  },
  {
    id: "timer",
    label: "Temps & Minuteur",
    icon: "⏱️",
    color: "#f13d67",
    tabColor: "#ffe1e7",
    cards: [
      ["Attends un peu", "🧍", "lavender"], ["Maintenant", "⏱️", "lavender"], ["Bientôt", "👋", "lavender"], ["Encore un peu", "🔄", "lavender"], ["C’est fini", "🏁", "blush"], ["Faire une pause", "🛝", "mint"],
    ],
  },
  {
    id: "health",
    label: "Santé & Douleur",
    icon: "🩺",
    color: "#ef476f",
    tabColor: "#ffe1e7",
    cards: [
      ["Médicament", "💊", "peach"], ["Pansement", "🩹", "peach"], ["Fièvre", "🤒", "blush"], ["J’ai froid", "🥶", "sky"], ["Fatigué", "😮‍💨", "sky"], ["Mal à la tête", "🤕", "blush"],
      ["Mal au ventre", "🤢", "blush"], ["Mal à la gorge", "🤒", "blush"], ["Mal aux oreilles", "👂", "blush"], ["Mal aux dents", "🦷", "blush"], ["Besoin de repos", "🛌", "mint"], ["Docteur", "🩺", "peach"],
    ],
  },
];

const state = {
  categories: loadCategories(),
  activeCategoryId: localStorage.getItem("pictos-active-category") || "social",
  sentence: [],
  editing: false,
  locked: false,
  timer: { seconds: 300, total: 300, running: false, interval: null },
  pain: Number(localStorage.getItem("pictos-pain") || 1),
  audio: null,
  audioUrl: null,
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
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadCategories() {
  try {
    const saved = JSON.parse(localStorage.getItem("pictos-categories"));
    return Array.isArray(saved) && saved.length ? saved : clone(DEFAULT_CATEGORIES);
  } catch {
    return clone(DEFAULT_CATEGORIES);
  }
}

function activeCategory() {
  return state.categories.find((category) => category.id === state.activeCategoryId) || state.categories[0];
}

function setActiveCategory(id) {
  if (state.locked) return showToast("Les commandes sont verrouillées");
  state.activeCategoryId = id;
  localStorage.setItem("pictos-active-category", id);
  render();
}

function renderQuickActions() {
  els.quickActions.innerHTML = QUICK_ACTIONS.map((item) => `
    <button class="quick-action" data-tone="${item.tone}" data-label="${item.label}" type="button" aria-label="Ajouter ${item.label}">
      <span class="quick-action-icon" aria-hidden="true">${item.icon}</span>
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
      <span class="category-tab-icon" aria-hidden="true">${category.icon}</span>
      <span>${category.label}</span>
    </button>
  `).join("");
  els.categoryNav.querySelectorAll(".category-tab").forEach((button) => {
    button.addEventListener("click", () => setActiveCategory(button.dataset.categoryId));
  });
}

function renderHeader(category) {
  els.categoryTitle.textContent = category.label;
  els.categoryHeadingIcon.textContent = category.icon;
  els.categoryDot.style.background = category.color;
  els.categoryDot.style.setProperty("--category-color", category.color);
  els.cardCount.textContent = `${category.cards.length} cartes`;
  els.editCardsButton.textContent = state.editing ? "✅ Finir la modification" : "✏️ Modifier les cartes";
  els.editCardsButton.setAttribute("aria-pressed", String(state.editing));
}

function renderCards(category) {
  const cards = category.cards.map((card, index) => {
    const [label, icon, tone] = card;
    return `
      <button class="card" data-tone="${tone}" data-card-index="${index}" data-label="${escapeHtml(label)}" type="button" aria-label="Ajouter ${escapeHtml(label)}">
        <span class="edit-badge" data-delete-index="${index}" role="button" aria-label="Supprimer ${escapeHtml(label)}">×</span>
        <span class="card-icon-wrap"><span class="card-icon" aria-hidden="true">${icon}</span></span>
        <span class="card-label">${escapeHtml(label)}</span>
      </button>
    `;
  }).join("");
  const addTile = `
    <button class="card add-card-tile" type="button" id="addCardTile" aria-label="Ajouter une carte">
      <span class="card-icon-wrap"><span class="card-icon" aria-hidden="true">＋</span></span>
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
        addToSentence(cardButton.dataset.label);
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

function addToSentence(label) {
  if (state.locked) return showToast("Les commandes sont verrouillées");
  state.sentence.push(label);
  updateSentence();
}

function updateSentence() {
  const hasWords = state.sentence.length > 0;
  els.sentenceBoard.classList.toggle("has-words", hasWords);
  els.sentenceText.textContent = hasWords ? state.sentence.join("  ·  ") : "Touche des images pour former une phrase…";
}

async function speakSentence() {
  if (!state.sentence.length) return showToast("Choisis d’abord une image");
  stopAudio();
  const text = state.sentence.join(" ");
  setReadButtonLoading(true);

  try {
    const response = await fetch("/api/speech", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    if (!response.ok) {
      let details = "ElevenLabs est indisponible";
      try {
        const payload = await response.json();
        details = payload.error || details;
      } catch {
        // Keep the friendly fallback message when the proxy returns non-JSON data.
      }
      throw new Error(details);
    }

    const audioUrl = URL.createObjectURL(await response.blob());
    const audio = new Audio(audioUrl);
    state.audio = audio;
    state.audioUrl = audioUrl;
    audio.addEventListener("ended", stopAudio, { once: true });
    await audio.play();
  } catch (error) {
    console.warn("ElevenLabs unavailable, using the local voice fallback.", error);
    showToast("ElevenLabs indisponible · voix locale utilisée");
    speakNativeSentence(text);
  } finally {
    setReadButtonLoading(false);
  }
}

function speakNativeSentence(text) {
  if (!("speechSynthesis" in window)) return showToast("Aucune lecture vocale n’est disponible ici");
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "fr-FR";
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}

function stopAudio() {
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

function deleteCard(index) {
  const category = activeCategory();
  const deleted = category.cards.splice(index, 1);
  saveCategories();
  render();
  showToast(`${deleted[0]?.[0] || "Carte"} supprimé(e)`);
}

function addCard() {
  if (state.locked) return showToast("Les commandes sont verrouillées");
  const label = window.prompt("Nom de la nouvelle carte :");
  if (!label?.trim()) return;
  const icon = window.prompt("Choisis un pictogramme (emoji) :", "⭐") || "⭐";
  const category = activeCategory();
  category.cards.push([label.trim(), icon.trim(), "white"]);
  saveCategories();
  render();
  showToast("Carte ajoutée");
}

function addCategory() {
  if (state.locked) return showToast("Les commandes sont verrouillées");
  const label = window.prompt("Nom de la nouvelle catégorie :");
  if (!label?.trim()) return;
  const id = `custom-${Date.now()}`;
  state.categories.push({ id, label: label.trim(), icon: "⭐", color: "#6e75e8", tabColor: "#e7e9ff", cards: [] });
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
document.querySelector("#healthShortcut").addEventListener("click", () => setActiveCategory("health"));
document.querySelector("#timerShortcut").addEventListener("click", () => setActiveCategory("timer"));
document.querySelector("#lockButton").addEventListener("click", (event) => {
  state.locked = !state.locked;
  event.currentTarget.setAttribute("aria-pressed", String(state.locked));
  showToast(state.locked ? "Commandes verrouillées" : "Commandes déverrouillées");
});
document.querySelector("#settingsButton").addEventListener("click", () => showToast("Réglages : utilisez Enregistrer pour conserver les choix"));

render();
