const assistants = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    category: "conversation",
    label: "Conversation",
    description: "Discutez, apprenez, rédigez et donnez vie à vos idées.",
    url: "https://chatgpt.com/",
    logoFile: "chatgpt.svg"
  },
  {
    id: "gemini",
    name: "Google Gemini",
    category: "creation",
    label: "Création",
    description: "Explorez les idées et travaillez avec du texte et des contenus.",
    url: "https://gemini.google.com/",
    logoFile: "gemini.svg"
  },
  {
    id: "claude",
    name: "Claude",
    category: "conversation",
    label: "Conversation",
    description: "Un assistant pour réfléchir, écrire et analyser en profondeur.",
    url: "https://claude.ai/",
    logoFile: "claude.svg"
  },
  {
    id: "copilot",
    name: "Microsoft Copilot",
    category: "productivite",
    label: "Productivité",
    description: "Un assistant pour vous aider dans vos tâches et vos projets.",
    url: "https://copilot.microsoft.com/",
    logoFile: "copilot.svg"
  },
  {
    id: "perplexity",
    name: "Perplexity",
    category: "recherche",
    label: "Recherche",
    description: "Explorez le web et obtenez des réponses accompagnées de sources.",
    url: "https://www.perplexity.ai/",
    logoFile: "perplexity.svg"
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    category: "conversation",
    label: "Conversation",
    description: "Discutez et explorez des sujets avec un assistant polyvalent.",
    url: "https://chat.deepseek.com/",
    logoFile: "deepseek.svg"
  },
  {
    id: "mistral",
    name: "Le Chat — Mistral",
    category: "productivite",
    label: "Productivité",
    description: "Un assistant conversationnel développé par Mistral AI.",
    url: "https://chat.mistral.ai/",
    logoFile: "mistral.svg"
  },
  {
    id: "grok",
    name: "Grok",
    category: "recherche",
    label: "Recherche",
    description: "Un assistant IA pour explorer des questions et des actualités.",
    url: "https://grok.com/",
    logoFile: "grok.svg"
  }
];

const grid = document.getElementById("aiGrid");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const filterButtons = [...document.querySelectorAll(".filter-chip")];

let activeFilter = "all";
let favorites = [];

try {
  favorites = JSON.parse(
    localStorage.getItem("iahub-favorites") || "[]"
  );
} catch {
  favorites = [];
}

// Chemin des images locales
function logoUrl(item) {
  return `logos/${item.logoFile}`;
}

// Affichage des cartes
function renderCards() {
  const query = searchInput.value.trim().toLocaleLowerCase("fr");

  const list = assistants.filter(item => {
    const matchesFilter =
      activeFilter === "all" ||
      (activeFilter === "favoris"
        ? favorites.includes(item.id)
        : item.category === activeFilter);

    const matchesQuery =
      `${item.name} ${item.description} ${item.label}`
        .toLocaleLowerCase("fr")
        .includes(query);

    return matchesFilter && matchesQuery;
  });

  grid.innerHTML = list.map(item => `
    <article class="ai-card">
      <div class="card-top">

        <div class="ai-logo">
          <img
            src="${logoUrl(item)}"
            alt="Logo de ${item.name}"
            loading="lazy"
            onerror="this.style.display='none'"
          >
        </div>

        <button
          class="favorite-btn ${favorites.includes(item.id) ? "is-favorite" : ""}"
          data-favorite="${item.id}"
          aria-label="${favorites.includes(item.id) ? "Retirer des favoris" : "Ajouter aux favoris"}"
          aria-pressed="${favorites.includes(item.id)}"
        >
          ${favorites.includes(item.id) ? "♥" : "♡"}
        </button>

      </div>

      <div class="card-category">${item.label}</div>

      <h3>${item.name}</h3>

      <p>${item.description}</p>

      <div class="card-footer">
        <span class="official-label">Site officiel</span>

        <a
          class="launch-link"
          href="${item.url}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Accéder à l'IA <span>↗</span>
        </a>
      </div>
    </article>
  `).join("");

  emptyState.hidden = list.length !== 0;
  grid.hidden = list.length === 0;

  document.getElementById("totalCount").textContent =
    assistants.length;

  document.getElementById("allCount").textContent =
    assistants.length;
}

// Filtres
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(b =>
      b.classList.toggle("selected", b === button)
    );

    activeFilter = button.dataset.filter;
    renderCards();
  });
});

// Gestion des favoris
grid.addEventListener("click", event => {
  const button = event.target.closest("[data-favorite]");

  if (!button) return;

  const id = button.dataset.favorite;

  favorites = favorites.includes(id)
    ? favorites.filter(x => x !== id)
    : [...favorites, id];

  try {
    localStorage.setItem(
      "iahub-favorites",
      JSON.stringify(favorites)
    );
  } catch {}

  renderCards();
});

// Recherche
searchInput.addEventListener("input", renderCards);

// Réinitialisation
document.getElementById("resetSearch").addEventListener("click", () => {
  searchInput.value = "";
  activeFilter = "all";

  filterButtons.forEach(button => {
    button.classList.toggle(
      "selected",
      button.dataset.filter === "all"
    );
  });

  renderCards();
});

// Raccourcis clavier
document.addEventListener("keydown", event => {
  if (
    event.key === "/" &&
    !["INPUT", "TEXTAREA"].includes(
      document.activeElement.tagName
    )
  ) {
    event.preventDefault();
    searchInput.focus();
  }

  if (event.key === "Escape") {
    searchInput.blur();
  }
});

// Année automatique
document.getElementById("year").textContent =
  new Date().getFullYear();

// Menu latéral
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const menuToggle = document.getElementById("menuToggle");

function closeMenu() {
  sidebar.classList.remove("open");
  overlay.classList.remove("show");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const open = sidebar.classList.toggle("open");

  overlay.classList.toggle("show", open);

  menuToggle.setAttribute(
    "aria-expanded",
    String(open)
  );
});

overlay.addEventListener("click", closeMenu);

// Navigation
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach(item => {
      item.classList.toggle("active", item === link);
    });

    closeMenu();
  });
});

// Accès aux favoris
document.getElementById("showFavorites").addEventListener("click", () => {
  activeFilter = "favoris";

  filterButtons.forEach(button =>
    button.classList.remove("selected")
  );

  renderCards();

  document.getElementById("catalogue").scrollIntoView({
    behavior: "smooth"
  });
});

// Lancement
renderCards();
