
const $ = id => document.getElementById(id);
const STORE = {
  favorites: "primegen_favorites_v2",
  history: "primegen_history_v2",
  remove: "primegen_remove_symbols_v2"
};

let category = "gaming";
let studioCategory = "gaming";
let visibleCount = 15;
let currentResults = [];
let toastTimer;
let modalCallback = null;

function readStore(key, fallback = []) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return data ?? fallback;
  } catch {
    return fallback;
  }
}
function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    showToast("Storage full. Kuch purane saved names remove karo.");
  }
}
function getFavorites() { return readStore(STORE.favorites); }
function getHistory() { return readStore(STORE.history); }
function removeSymbols() { return $("removeEmoji").checked; }

const fontMaps = [
  {name:"Bold", map:"𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳", upper:"𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙"},
  {name:"Italic", map:"𝑎𝑏𝑐𝑑𝑒𝑓𝑔𝒉𝑖𝑗𝑘𝑙𝑚𝑛𝑜𝑝𝑞𝑟𝑠𝑡𝑢𝑣𝑤𝑥𝑦𝑧", upper:"𝐴𝐵𝐶𝐷𝐸𝐹𝐺𝐻𝐼𝐽𝐾𝐿𝑀𝑁𝑂𝑃𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝑋𝑌𝑍"},
  {name:"Bold Italic", map:"𝒂𝒃𝒄𝒅𝒆𝒇𝒈𝒉𝒊𝒋𝒌𝒍𝒎𝒏𝒐𝒑𝒒𝒓𝒔𝒕𝒖𝒗𝒘𝒙𝒚𝒛", upper:"𝑨𝑩𝑪𝑫𝑬𝑭𝑮𝑯𝑰𝑱𝑲𝑳𝑴𝑵𝑶𝑷𝑸𝑹𝑺𝑻𝑼𝑽𝑾𝑿𝒀𝒁"},
  {name:"Script", map:"𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏", upper:"𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵"},
  {name:"Fraktur", map:"𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷", upper:"𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ"},
  {name:"Double", map:"𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫", upper:"𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ"},
  {name:"Sans Bold", map:"𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇", upper:"𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭"},
  {name:"Monospace", map:"𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣", upper:"𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉"}
];

const decorations = {
  gaming: [
    ["", ""], ["『", "』"], ["乂", "乂"], ["亗 ", " 亗"],
    ["メ", "メ"], ["〆", "〆"], ["꧁༺", "༻꧂"], ["么", "么"],
    ["⚡", "⚡"], ["★彡", "彡★"], ["ツ", "ツ"], ["×͜× ", ""],
    ["♛ ", " ♛"], ["༒", "༒"], ["「", "」"]
  ],
  tiktok: [
    ["", ""], ["♡ ", " ♡"], ["✧", "✧"], ["୨୧ ", " ୨୧"],
    ["★ ", " ★"], ["⋆", "⋆"], ["ꨄ ", " ꨄ"], ["☾ ", " ☽"],
    ["𐙚 ", " 𐙚"], ["ღ ", " ღ"], ["✿ ", " ✿"], ["⭒", "⭒"],
    ["♡︎", "♡︎"], ["ೃ ", " ೃ"], ["༄ ", " ༄"]
  ],
  youtube: [
    ["", ""], ["▶ ", ""], ["YT・", ""], ["『", "』"],
    ["★ ", " ★"], ["⚡ ", ""], ["ᴾᴿᴼ ", ""], ["ツ ", ""],
    ["✦ ", " ✦"], ["亗 ", " 亗"], ["• ", " •"], ["✓ ", ""],
    ["THE ", ""], ["乂 ", " 乂"], ["✧ ", " ✧"]
  ],
  instagram: [
    ["", ""], ["♡ ", " ♡"], ["✧ ", " ✧"], ["୨୧ ", " ୨୧"],
    ["☾ ", " ☽"], ["⋆ ", " ⋆"], ["ꨄ ", " ꨄ"], ["✿ ", " ✿"],
    ["𐙚 ", " 𐙚"], ["ღ ", " ღ"], ["⭒ ", " ⭒"], ["❀ ", " ❀"],
    ["༄ ", " ༄"], ["✦ ", " ✦"], ["「", "」"]
  ]
};

const categoryNames = {
  gaming: "Gaming", tiktok: "TikTok",
  youtube: "YouTube", instagram: "Instagram"
};

function applyFont(text, fontIndex) {
  const font = fontMaps[fontIndex % fontMaps.length];
  const lower = Array.from(font.map);
  const upper = Array.from(font.upper);
  return Array.from(text).map(char => {
    const code = char.codePointAt(0);
    if (code >= 97 && code <= 122) return lower[code - 97] || char;
    if (code >= 65 && code <= 90) return upper[code - 65] || char;
    return char;
  }).join("");
}

function caseVariant(text, variant) {
  const chars = Array.from(text);
  if (variant === 0) return text;
  if (variant === 1) return text.toUpperCase();
  if (variant === 2) return text.toLowerCase();
  if (variant === 3) return chars.map((c,i) => i % 2 ? c.toLowerCase() : c.toUpperCase()).join("");
  if (variant === 4) return chars.map((c,i) => i % 2 ? c.toUpperCase() : c.toLowerCase()).join("");
  if (variant === 5) return text.replace(/\b\w/g, c => c.toUpperCase());
  if (variant === 6) return chars.map(c => /[aeiou]/i.test(c) ? c.toUpperCase() : c).join("");
  if (variant === 7) return chars.map(c => /[bcdfghjklmnpqrstvwxyz]/i.test(c) ? c.toUpperCase() : c).join("");
  if (variant === 8) return chars.join(" ");
  return chars.map(c => c === c.toLowerCase() ? c.toUpperCase() : c.toLowerCase()).join("");
}

function makeStyles(name, cat, plainOnly) {
  const styles = [];
  const seen = new Set();
  const wrappers = decorations[cat] || decorations.gaming;
  for (let f = 0; f < fontMaps.length; f++) {
    for (let v = 0; v < 10; v++) {
      const base = caseVariant(applyFont(name, f), v);
      for (let w = 0; w < (plainOnly ? 1 : wrappers.length); w++) {
        const pair = wrappers[w];
        const output = plainOnly ? base : pair[0] + base + pair[1];
        if (output && !seen.has(output)) {
          seen.add(output);
          styles.push({
            id: cat + "-" + f + "-" + v + "-" + w + "-" + output,
            name: output,
            label: fontMaps[f].name + (v ? " variation " + (v + 1) : "") + (w && !plainOnly ? " design " + (w + 1) : ""),
            category: cat
          });
        }
      }
    }
  }
  return styles;
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function showModal(message, title = "PRIME Studio", onConfirm = null, confirmText = "Confirm") {
  modalCallback = onConfirm;
  $("modalTitle").textContent = title;
  $("modalMessage").textContent = message;
  $("modalConfirm").textContent = confirmText;
  $("modalCancel").classList.toggle("hidden", !onConfirm);
  $("modal").classList.remove("hidden");
}
function closeModal() { $("modal").classList.add("hidden"); modalCallback = null; }
$("modalCancel").addEventListener("click", closeModal);
$("modalConfirm").addEventListener("click", () => {
  const callback = modalCallback;
  closeModal();
  if (callback) callback();
});
$("modal").addEventListener("click", e => { if (e.target === $("modal")) closeModal(); });

function goTo(screen) {
  document.querySelectorAll(".screen").forEach(el => el.classList.remove("active"));
  const target = $("screen-" + screen);
  if (target) target.classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.screen === screen));
  $("sidebar").classList.remove("open");
  if (screen === "favorites") renderFavorites();
  if (screen === "history") renderHistory();
  window.scrollTo({top:0,behavior:"smooth"});
}

document.querySelectorAll("[data-screen]").forEach(btn => {
  btn.addEventListener("click", () => goTo(btn.dataset.screen));
});
$("menuBtn").addEventListener("click", () => $("sidebar").classList.toggle("open"));

document.querySelectorAll(".category-card").forEach(btn => {
  btn.addEventListener("click", () => {
    category = btn.dataset.category;
    document.querySelectorAll(".category-card").forEach(b => b.classList.toggle("selected", b === btn));
  });
});

function createCard(item, index) {
  const card = document.createElement("article");
  card.className = "name-card";

  const top = document.createElement("div");
  top.className = "name-card-top";
  const number = document.createElement("span");
  number.className = "style-number";
  number.textContent = "STYLE " + String(index + 1).padStart(2, "0");
  const tag = document.createElement("span");
  tag.className = "style-tag";
  tag.textContent = categoryNames[item.category] || "Style";
  top.append(number, tag);

  const preview = document.createElement("div");
  preview.className = "name-preview";
  preview.textContent = item.name;
  preview.title = item.name;

  const bottom = document.createElement("div");
  bottom.className = "name-card-bottom";
  const label = document.createElement("span");
  label.className = "style-tag";
  label.textContent = item.label.length > 25 ? item.label.slice(0, 23) + "…" : item.label;

  const actions = document.createElement("div");
  actions.className = "card-actions";

  const fav = document.createElement("button");
  fav.className = "icon-btn" + (getFavorites().some(f => f.name === item.name) ? " saved" : "");
  fav.textContent = getFavorites().some(f => f.name === item.name) ? "♥" : "♡";
  fav.title = "Save favorite";
  fav.setAttribute("aria-label", "Toggle favorite");
  fav.addEventListener("click", () => toggleFavorite(item));

  const copy = document.createElement("button");
  copy.className = "icon-btn";
  copy.textContent = "⧉";
  copy.title = "Copy name";
  copy.setAttribute("aria-label", "Copy name");
  copy.addEventListener("click", () => copyText(item.name));

  actions.append(fav, copy);
  bottom.append(label, actions);
  card.append(top, preview, bottom);
  return card;
}

function renderResults(container, items, limit = 15) {
  container.replaceChildren();
  if (!items.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    const icon = document.createElement("div");
    icon.className = "empty-icon";
    icon.textContent = "✦";
    const title = document.createElement("h3");
    title.textContent = "Nothing here yet";
    const message = document.createElement("p");
    message.textContent = "Generate a name or save a style to see it here.";
    empty.append(icon, title, message);
    container.append(empty);
    return;
  }
  items.slice(0, limit).forEach((item, i) => container.append(createCard(item, i)));
}

function generate() {
  const name = $("nameInput").value.trim();
  if (!name) {
    showToast("Pehle apna naam enter karo.");
    $("nameInput").focus();
    return;
  }
  currentResults = makeStyles(name, category, removeSymbols());
  visibleCount = 15;
  renderResults($("results"), currentResults, visibleCount);
  $("resultCount").textContent = Math.min(visibleCount, currentResults.length) + " STYLES";
  $("showMoreBtn").classList.toggle("hidden", currentResults.length <= visibleCount);
  const history = getHistory();
  history.unshift({name, category, date: new Date().toISOString()});
  writeStore(STORE.history, history.slice(0, 50));
  updateCounts();
}

$("generateBtn").addEventListener("click", generate);
$("nameInput").addEventListener("keydown", e => { if (e.key === "Enter") generate(); });
$("clearName").addEventListener("click", () => { $("nameInput").value = ""; $("nameInput").focus(); });
$("showMoreBtn").addEventListener("click", () => {
  visibleCount = Math.min(visibleCount + 15, currentResults.length);
  renderResults($("results"), currentResults, visibleCount);
  $("resultCount").textContent = Math.min(visibleCount, currentResults.length) + " STYLES";
  $("showMoreBtn").classList.toggle("hidden", visibleCount >= currentResults.length);
});

function toggleFavorite(item) {
  let favorites = getFavorites();
  if (favorites.some(f => f.name === item.name)) {
    favorites = favorites.filter(f => f.name !== item.name);
    showToast("Favorite se remove kar diya.");
  } else {
    favorites.unshift(item);
    showToast("Favorite save ho gaya.");
  }
  writeStore(STORE.favorites, favorites);
  updateCounts();
  renderResults($("favoritesResults"), getFavorites(), 100);
  renderResults($("studioResults"), studioItems, 15);
  if (currentResults.length) renderResults($("results"), currentResults, visibleCount);
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const field = document.createElement("textarea");
      field.value = text;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.append(field);
      field.select();
      const ok = document.execCommand("copy");
      field.remove();
      if (!ok) throw new Error("Copy failed");
    }
    showToast("Name copied. Ab paste kar sakte ho.");
  } catch {
    showModal("Is browser mein automatic copy available nahi. Name ko select karke manually copy karo.", "Copy unavailable");
  }
}

function updateCounts() {
  $("favCount").textContent = getFavorites().length;
}

function renderFavorites() {
  renderResults($("favoritesResults"), getFavorites(), 100);
}
function renderHistory() {
  const items = getHistory().map((item, i) => ({
    name: item.name,
    category: item.category || "gaming",
    label: item.date ? new Date(item.date).toLocaleDateString() : "Recent",
    id: "history-" + i
  }));
  renderResults($("historyResults"), items, 50);
}
$("clearHistory").addEventListener("click", () => showModal(
  "Kya tum apni puri generation history clear karna chahte ho?",
  "Clear history",
  () => { writeStore(STORE.history, []); renderHistory(); showToast("History clear ho gayi."); },
  "Clear history"
));
$("clearFavorites").addEventListener("click", () => showModal(
  "Kya tum apne tamam favorite names remove karna chahte ho?",
  "Clear favorites",
  () => { writeStore(STORE.favorites, []); updateCounts(); renderFavorites(); showToast("Favorites clear ho gaye."); },
  "Clear favorites"
));
$("resetData").addEventListener("click", () => showModal(
  "Is device se favorites aur history dono clear ho jayenge.",
  "Reset local data",
  () => {
    writeStore(STORE.favorites, []);
    writeStore(STORE.history, []);
    updateCounts();
    renderFavorites();
    renderHistory();
    showToast("Local data reset ho gaya.");
  },
  "Reset data"
));

const studioInput = $("studioInput");
let studioItems = [];
function generateStudio() {
  const name = studioInput.value.trim() || $("nameInput").value.trim();
  if (!name) {
    showToast("Studio mein pehle naam enter karo.");
    studioInput.focus();
    return;
  }
  studioInput.value = name;
  studioItems = makeStyles(name, studioCategory, removeSymbols());
  renderResults($("studioResults"), studioItems, 15);
}
$("studioGenerate").addEventListener("click", generateStudio);
studioInput.addEventListener("keydown", e => { if (e.key === "Enter") generateStudio(); });
document.querySelectorAll(".studio-tab").forEach(btn => {
  btn.addEventListener("click", () => {
    studioCategory = btn.dataset.category;
    document.querySelectorAll(".studio-tab").forEach(b => b.classList.toggle("active", b === btn));
    generateStudio();
  });
});

$("removeEmoji").addEventListener("change", () => {
  writeStore(STORE.remove, removeSymbols());
  if (currentResults.length) generate();
  if (studioInput.value.trim()) generateStudio();
});
$("settingsRemoveEmoji").addEventListener("change", () => {
  $("removeEmoji").checked = $("settingsRemoveEmoji").checked;
  writeStore(STORE.remove, removeSymbols());
  showToast("Preference update ho gayi.");
});

const savedRemove = localStorage.getItem(STORE.remove);
if (savedRemove !== null) $("removeEmoji").checked = savedRemove === "true";
$("settingsRemoveEmoji").checked = $("removeEmoji").checked;

updateCounts();
renderFavorites();
