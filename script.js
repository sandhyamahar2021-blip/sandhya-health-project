const DATA_URL = "data.json";
const STORAGE_KEYS = { favourites: "chabahilHealthFavourites", additions: "chabahilHealthAdditions", theme: "chabahilHealthTheme" };

const searchInput = document.querySelector("#search-input");
const categoryFilter = document.querySelector("#category-filter");
const sortSelect = document.querySelector("#sort-select");
const recordsGrid = document.querySelector("#records-grid");
const messageBox = document.querySelector("#directory-message");
const statusText = document.querySelector("#data-status");
const countSummary = document.querySelector("#count-summary");
const averageSummary = document.querySelector("#average-summary");
const favouriteSummary = document.querySelector("#favourite-summary");
const reportForm = document.querySelector("#report-form");

let records = [];
let favourites = loadStorage(STORAGE_KEYS.favourites, []);
let additions = loadStorage(STORAGE_KEYS.additions, []);

function loadStorage(key, fallback) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return Array.isArray(fallback) && Array.isArray(saved) ? saved : (saved ?? fallback);
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    showMessage("Your browser could not save this change. Check its storage settings.");
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function buildCategoryOptions(items) {
  const previousChoice = categoryFilter.value;
  const categories = [...new Set(items.map(({ category }) => category))].sort();
  categoryFilter.innerHTML = '<option value="all">All categories</option>' +
    categories.map((category) => `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`).join("");
  const requestedCategory = new URLSearchParams(window.location.search).get("type");
  const wantedCategory = previousChoice !== "all" && categories.includes(previousChoice) ? previousChoice : requestedCategory;
  if (wantedCategory && categories.includes(wantedCategory)) categoryFilter.value = wantedCategory;
}

// Category illustration shown until a real facility photo is added (clearly labelled as not a photo).
function categoryIllustration(category) {
  const text = category.toLowerCase();
  const kind = text.includes("hospital") ? "hospital" : text.includes("dental") ? "dental"
    : text.includes("pharmacy") || text.includes("medical") ? "pharmacy" : "clinic";
  const symbols = {
    hospital: '<rect x="60" y="45" width="120" height="85" rx="6" fill="#fff"/><rect x="108" y="62" width="24" height="50" fill="#066b58"/><rect x="95" y="75" width="50" height="24" fill="#066b58"/><rect x="108" y="108" width="24" height="22" fill="#9fd8c8"/>',
    pharmacy: '<rect x="62" y="60" width="116" height="70" rx="6" fill="#fff"/><path d="M62 60h116l-10-20H72z" fill="#066b58"/><rect x="112" y="76" width="16" height="40" fill="#066b58"/><rect x="100" y="88" width="40" height="16" fill="#066b58"/>',
    dental: '<path d="M90 55c12-10 25 0 30 0s18-10 30 0c10 10 4 35-2 55-3 12-9 12-12 0-3-14-6-20-16-20s-13 6-16 20c-3 12-9 12-12 0-6-20-12-45-2-55z" fill="#fff"/>',
    clinic: '<rect x="65" y="55" width="110" height="75" rx="8" fill="#fff"/><rect x="108" y="70" width="24" height="45" fill="#066b58"/><rect x="98" y="80" width="44" height="24" fill="#066b58"/>'
  };
  return `<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a ${kind}"><rect width="240" height="150" fill="#cdebe1"/><circle cx="195" cy="35" r="14" fill="#f2b84b"/>${symbols[kind]}<rect x="0" y="130" width="240" height="20" fill="#9fd8c8"/></svg>`;
}

function renderRecords(items) {
  recordsGrid.innerHTML = items.map((record) => {
    const saved = favourites.includes(record.id);
    return `
      <article class="record-card" data-record-id="${escapeHTML(record.id)}">
        <div class="card-top">
          <span class="category-tag">${escapeHTML(record.category)}</span>
          <button class="favourite-button" type="button" data-action="favourite"
            aria-label="${saved ? "Remove from" : "Add to"} favourites: ${escapeHTML(record.name)}"
            aria-pressed="${saved}">${saved ? "★" : "☆"}</button>
        </div>
        ${record.imageUrl
          ? `<figure class="facility-photo">
               <img src="${escapeHTML(record.imageUrl)}" alt="${escapeHTML(record.imageAlt || `Photograph of ${record.name}`)}" loading="lazy">
               <figcaption>Photo: ${escapeHTML(record.imageCredit || "Source credited in sources.md")}</figcaption>
             </figure>`
          : `<figure class="facility-photo illustration">
               ${categoryIllustration(record.category)}
               <figcaption>Illustration only, not a photo. Real photo to be added after my visit.</figcaption>
             </figure>`}
        <h3>${escapeHTML(record.name)}</h3>
        <p>${escapeHTML(record.address)}</p>
        <div class="record-meta"><span>Approx. distance</span><strong>${Number(record.distanceMeters).toLocaleString()} m</strong></div>
        <span class="verification">${escapeHTML(record.verificationStatus || "Added by visitor")}</span>
        <div class="card-links">
          <a href="${escapeHTML(record.googleMapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(record.name + " " + record.address + " Kathmandu Nepal")}`)}" target="_blank" rel="noopener">View on Google Maps ↗</a>
          <a href="${escapeHTML(record.googleImagesUrl || `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(record.name + " " + record.address + " Kathmandu Nepal")}`)}" target="_blank" rel="noopener">Search actual photos ↗</a>
          ${record.imageSource ? `<a href="${escapeHTML(record.imageSource)}" target="_blank" rel="noopener">Photo source ↗</a>` : ""}
        </div>
      </article>`;
  }).join("");
}

// Pure-CSS bar chart (stretch task): bar width is distance divided by the largest distance shown.
function renderChart(items) {
  const chart = document.querySelector("#distance-chart");
  const longest = items.reduce((max, { distanceMeters }) => Math.max(max, Number(distanceMeters)), 0);
  chart.innerHTML = items.map(({ name, distanceMeters }) => {
    const width = longest ? Math.max(2, Math.round((Number(distanceMeters) / longest) * 100)) : 0;
    return `<li class="bar-row"><span class="bar-label">${escapeHTML(name)}</span>
      <span class="bar-track" aria-hidden="true"><span class="bar-fill" style="width:${width}%"></span></span>
      <span class="bar-value">${Number(distanceMeters).toLocaleString()} m</span></li>`;
  }).join("");
}

function showMessage(message) {
  messageBox.textContent = message;
  messageBox.hidden = false;
}

function updateSummary(items) {
  const totalDistance = items.reduce((total, record) => total + Number(record.distanceMeters), 0);
  const average = items.length ? Math.round(totalDistance / items.length) : null;
  countSummary.textContent = items.length;
  averageSummary.textContent = average === null ? "—" : `${average.toLocaleString()} m`;
  favouriteSummary.textContent = favourites.length;
}

function applyFilters() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  const sortDirection = sortSelect.value;
  let visibleRecords = records.filter((record) => {
    const searchableText = `${record.name} ${record.category} ${record.address}`.toLowerCase();
    const matchesSearch = searchableText.includes(searchTerm);
    const matchesCategory = selectedCategory === "all" || record.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  visibleRecords = [...visibleRecords].sort((a, b) =>
    sortDirection === "near"
      ? Number(a.distanceMeters) - Number(b.distanceMeters)
      : Number(b.distanceMeters) - Number(a.distanceMeters)
  );

  updateSummary(visibleRecords);
  renderRecords(visibleRecords);
  renderChart(visibleRecords);
  if (visibleRecords.length === 0) showMessage("No places match your search. Try another word or category.");
  else messageBox.hidden = true;

  const url = new URL(window.location.href);
  if (selectedCategory === "all") url.searchParams.delete("type");
  else url.searchParams.set("type", selectedCategory);
  window.history.replaceState({}, "", url);
}

async function loadRecords() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
    const originalRecords = await response.json();
    records = [...originalRecords, ...additions];
    buildCategoryOptions(records);
    statusText.textContent = `${originalRecords.length} candidate records loaded`;
    applyFilters();
  } catch (error) {
    statusText.textContent = "Could not load data";
    showMessage("We could not load data.json. Run this site with VS Code Live Server or GitHub Pages, and check that data.json is in the project root.");
    console.error("Unable to load data.json:", error);
  }
}

// Event delegation: one click listener handles every favourite button in the card container.
recordsGrid.addEventListener("click", (event) => {
  const favouriteButton = event.target.closest('[data-action="favourite"]');
  if (!favouriteButton) return;
  const card = favouriteButton.closest("[data-record-id]");
  const recordId = Number(card.dataset.recordId);
  favourites = favourites.includes(recordId)
    ? favourites.filter((id) => id !== recordId)
    : [...favourites, recordId];
  saveStorage(STORAGE_KEYS.favourites, favourites);
  applyFilters();
});

searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
sortSelect.addEventListener("change", applyFilters);

function setFieldError(fieldName, message) {
  document.querySelector(`#${fieldName}-error`).textContent = message;
  const inputName = fieldName === "distance" ? "distanceMeters" : fieldName;
  document.querySelector(`[name="${inputName}"]`).setAttribute("aria-invalid", message ? "true" : "false");
}

function validateForm(formData) {
  const name = String(formData.get("name")).trim();
  const category = String(formData.get("category")).trim();
  const address = String(formData.get("address")).trim();
  const distance = Number(formData.get("distanceMeters"));
  const errors = {
    name: name.length < 2 ? "Enter a place name with at least 2 characters." : "",
    category: !category ? "Choose a category." : "",
    address: address.length < 4 ? "Enter a more complete address." : "",
    distanceMeters: !Number.isFinite(distance) || distance < 0 || distance > 20000 ? "Enter a distance from 0 to 20,000 metres." : ""
  };
  Object.entries(errors).forEach(([field, error]) => setFieldError(field === "distanceMeters" ? "distance" : field, error));
  return { valid: Object.values(errors).every((error) => !error), name, category, address, distance };
}

reportForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(reportForm);
  const result = validateForm(formData);
  if (!result.valid) return;

  const newRecord = {
    id: Date.now(),
    name: result.name,
    category: result.category,
    address: result.address,
    distanceMeters: result.distance,
    verificationStatus: "Community suggestion — verify before use",
    sourceUrl: "Added locally by a visitor",
    notes: "Confirm this entry in person before treating it as verified."
  };
  additions = [...additions, newRecord];
  records = [...records, newRecord];
  saveStorage(STORAGE_KEYS.additions, additions);
  buildCategoryOptions(records);
  reportForm.reset();
  document.querySelector("#form-success").textContent = "Place added on this browser. Please verify it before sharing the project.";
  applyFilters();
});

const themeToggle = document.querySelector("#theme-toggle");
function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeToggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
}
applyTheme(loadStorage(STORAGE_KEYS.theme, "light"));
themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  saveStorage(STORAGE_KEYS.theme, nextTheme);
  applyTheme(nextTheme);
});

loadRecords();
