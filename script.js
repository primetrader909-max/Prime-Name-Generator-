
"use strict";

const $ = (id) => document.getElementById(id);

const categoryData = {
  gaming: {
    title: "Gaming Styles",
    wrappers: [
      ["亗 ", " 亗"], ["꧁༺", "༻꧂"], ["乂", "乂"],
      ["『", "』"], ["♛ ", " ♛"], ["メ", "メ"],
      ["⚡ ", " ⚡"], ["★彡", "彡★"], ["☠ ", " ☠"],
      ["༒", "༒"], ["⫷ ", " ⫸"], ["♜ ", " ♜"],
      ["ツ", "ツ"], ["𓆩", "𓆪"], ["么 ", " 么"]
    ]
  },
  tiktok: {
    title: "TikTok Styles",
    wrappers: [
      ["✧ ", " ✧"], ["♡ ", " ♡"], ["୨୧ ", " ୨୧"],
      ["✿ ", " ✿"], ["☁ ", " ☁"], ["ꨄ ", ""],
      ["⋆｡ ", " ｡⋆"], ["ღ ", " ღ"], ["☾ ", " ☽"],
      ["❀ ", " ❀"], ["ᥫ᭡ ", ""], ["• ", " •"],
      ["ミ★ ", " ★彡"], ["⌁ ", " ⌁"], ["✦ ", " ✦"]
    ]
  },
  youtube: {
    title: "YouTube Styles",
    wrappers: [
      ["▶ ", ""], ["꧁ ", " ꧂"], ["★彡 ", " 彡★"],
      ["♛ ", " ♛"], ["⚡ ", " ⚡"], ["『YT』", ""],
      ["亗 ", " 亗"], ["▰ ", " ▰"], ["乂 ", " 乂"],
      ["♠ ", " ♠"], ["✦ ", " ✦"], ["ツ ", " ツ"],
      ["⫷ ", " ⫸"], ["༒ ", " ༒"], ["✪ ", " ✪"]
    ]
  },
  instagram: {
    title: "Instagram Styles",
    wrappers: [
      ["♡ ", " ♡"], ["✿ ", " ✿"], ["✧ ", " ✧"],
      ["☾ ", " ☽"], ["୨୧ ", " ୨୧"], ["ღ ", " ღ"],
      ["𓆩", "𓆪"], ["⋆ ", " ⋆"], ["❀ ", " ❀"],
      ["✦ ", " ✦"], ["⟡ ", " ⟡"], ["ꨄ ", ""],
      ["⌁ ", " ⌁"], ["• ", " •"], ["୭ ", " ୭"]
    ]
  }
};

/* Unicode alphabet maps used to create font variations.
   Some characters depend on the fonts installed on the device. */
const alphabets = [
  ["abcdefghijklmnopqrstuvwxyz", "𝒶𝒷𝒸𝒹𝑒𝒻𝑔𝒽𝒾𝒿𝓀𝓁𝓂𝓃𝑜𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏"],
  ["abcdefghijklmnopqrstuvwxyz", "𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃"],
  ["abcdefghijklmnopqrstuvwxyz", "𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫"],
  ["abcdefghijklmnopqrstuvwxyz", "𝖆𝖇𝖈𝖉𝖊𝖋𝖌𝖍𝖎𝖏𝖐𝖑𝖒𝖓𝖔𝖕𝖖𝖗𝖘𝖙𝖚𝖛𝖜𝖝𝖞𝖟"],
  ["abcdefghijklmnopqrstuvwxyz", "𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹𝘺𝘻"],
  ["abcdefghijklmnopqrstuvwxyz", "𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇"],
  ["abcdefghijklmnopqrstuvwxyz", "𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣"],
  ["abcdefghijklmnopqrstuvwxyz", "ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ"],
  ["abcdefghijklmnopqrstuvwxyz", "ａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚ"],
  ["abcdefghijklmnopqrstuvwxyz", "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ"]
];

const state = {
  category: "gaming",
  showAll: false,
  styles: [],
  selected: new Set(),
  favorites: load("primeFavorites"),
  history: load("primeHistory")
};

function load(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function store(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    notify("Storage unavailable on this browser.");
  }
}

function convertFont(text, index) {
  const [source, targetString] = alphabets[index % alphabets.length];
  const target = Array.from(targetString);

  return Array.from(text).map((character) => {
    const lower = character.toLowerCase();
    const position = source.indexOf(lower);
    if (position < 0) return character;

    let output = target[position] || character;
    if (character !== lower) output = output.toUpperCase();
    return output;
  }).join("");
}

function cleanDecorations(text) {
  return text
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
    .replace(/[亗꧁༺༻꧂乂『』♛メ⚡★彡☠༒⫷⫸♜ツ𓆩𓆪么✧♡୨୧✿ꨄ☁⋆ღ☾❀ᥫ᭡•▶▰♠✦✪⟡⌁୭]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

function notify(message) {
  const element = $("message");
  if (!element) return;
  element.textContent = message;
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => element.textContent = "", 2500);
}

function generateStyles() {
  const name = $("nameInput").value.trim().slice(0, 24);
  if (!name) {
    notify("Please enter your name first.");
    $("nameInput").focus();
    return false;
  }

  const wrappers = categoryData[state.category].wrappers;
  const remove = $("removeEmojis").checked;
  state.styles = [];

  /* 10 font variations x 10 decorative layouts = 100 combinations.
     The category view initially displays 15 styles. */
  for (let fontIndex = 0; fontIndex < 10; fontIndex++) {
    for (let wrapIndex = 0; wrapIndex < 10; wrapIndex++) {
      const wrapper = wrappers[wrapIndex % wrappers.length];
      const converted = convertFont(name, fontIndex);
      const value = remove
        ? cleanDecorations(converted)
        : `${wrapper[0]}${converted}${wrapper[1]}`;

      state.styles.push({
        id: `${fontIndex}-${wrapIndex}`,
        text: value,
        fontIndex,
        wrapIndex
      });
    }
  }

  state.selected.clear();
  state.showAll = false;
  $("resultsTitle").textContent = categoryData[state.category].title;
  $("moreStylesBtn").textContent = "SHOW ALL 100 STYLES";
  renderStyles();
  $("previewName").textContent = state.styles[0].text;
  addHistory(name);
  return true;
}

function renderStyles() {
  const list = $("stylesList");
  list.replaceChildren();

  const visible = state.showAll ? state.styles : state.styles.slice(0, 15);
  $("styleCount").textContent = `${visible.length} STYLES`;

  visible.forEach((style, index) => {
    const row = document.createElement("div");
    row.className = "style-row";
    if (state.selected.has(style.id)) row.classList.add("selected");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "style-check";
    checkbox.checked = state.selected.has(style.id);
    checkbox.setAttribute("aria-label", `Select style ${index + 1}`);

    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        state.selected.add(style.id);
        $("previewName").textContent = style.text;
      } else {
        state.selected.delete(style.id);
      }
      row.classList.toggle("selected", checkbox.checked);
    });

    const number = document.createElement("span");
    number.className = "style-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const name = document.createElement("span");
    name.className = "style-name";
    name.textContent = style.text;

    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "button copy-one";
    copy.textContent = "Copy";
    copy.addEventListener("click", () => copyText(style.text));

    row.append(checkbox, number, name, copy);
    list.appendChild(row);
  });
}

async function copyText(value) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
    } else {
      const temporary = document.createElement("textarea");
      temporary.value = value;
      temporary.style.position = "fixed";
      temporary.style.opacity = "0";
      document.body.appendChild(temporary);
      temporary.select();
      const success = document.execCommand("copy");
      temporary.remove();
      if (!success) throw new Error("Copy unavailable");
    }
    notify("Copied successfully!");
  } catch {
    notify("Copy failed. Please select and copy the name manually.");
  }
}

function addHistory(name) {
  const entry = {
    name,
    category: state.category,
    date: new Date().toISOString()
  };
  state.history = [entry, ...state.history.filter(item =>
    typeof item === "object" && item.name !== name
  )].slice(0, 30);
  store("primeHistory", state.history);
}

function renderFavorites() {
  const list = $("favoritesList");
  list.replaceChildren();
  $("favoriteCount").textContent = `${state.favorites.length} SAVED`;

  if (!state.favorites.length) {
    const empty = document.createElement("p");
    empty.className = "empty-note";
    empty.textContent = "Your favorite names will appear here.";
    list.appendChild(empty);
    return;
  }

  state.favorites.forEach((value) => {
    const row = document.createElement("div");
    row.className = "saved-row";

    const name = document.createElement("span");
    name.className = "style-name";
    name.textContent = value;

    const copy = document.createElement("button");
    copy.className = "button copy-one";
    copy.textContent = "Copy";
    copy.addEventListener("click", () => copyText(value));

    const remove = document.createElement("button");
    remove.className = "button copy-one";
    remove.textContent = "✕";
    remove.setAttribute("aria-label", "Remove favorite");
    remove.addEventListener("click", () => {
      state.favorites = state.favorites.filter(item => item !== value);
      store("primeFavorites", state.favorites);
      renderFavorites();
    });

    row.append(name, copy, remove);
    list.appendChild(row);
  });
}

function renderHistory() {
  const list = $("historyList");
  list.replaceChildren();

  if (!state.history.length) {
    const empty = document.createElement("p");
    empty.className = "empty-note";
    empty.textContent = "No recent names yet.";
    list.appendChild(empty);
    return;
  }

  state.history.forEach((entry) => {
    const name = typeof entry === "string" ? entry : entry.name;
    const row = document.createElement("div");
    row.className = "saved-row";

    const label = document.createElement("span");
    label.className = "style-name";
    label.textContent = name;

    const copy = document.createElement("button");
    copy.className = "button copy-one";
    copy.textContent = "Copy";
    copy.addEventListener("click", () => copyText(name));

    row.append(label, copy);
    list.appendChild(row);
  });
}

function selectCategory(category) {
  if (!categoryData[category]) return;
  state.category = category;

  document.querySelectorAll(".category").forEach(button => {
    button.classList.toggle("active", button.dataset.category === category);
  });

  generateStyles();
}

$("generateBtn").addEventListener("click", generateStyles);
$("nameInput").addEventListener("keydown", event => {
  if (event.key === "Enter") generateStyles();
});

$("categoryGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (button) selectCategory(button.dataset.category);
});

$("removeEmojis").addEventListener("change", generateStyles);

$("moreStylesBtn").addEventListener("click", () => {
  state.showAll = !state.showAll;
  $("moreStylesBtn").textContent = state.showAll
    ? "SHOW 15 STYLES"
    : "SHOW ALL 100 STYLES";
  renderStyles();
});

$("selectAllBtn").addEventListener("click", () => {
  const visible = state.showAll ? state.styles : state.styles.slice(0, 15);
  visible.forEach(style => state.selected.add(style.id));
  renderStyles();
  notify(`${visible.length} styles selected.`);
});

$("clearSelectionBtn").addEventListener("click", () => {
  state.selected.clear();
  renderStyles();
  notify("Selection cleared.");
});

$("copySelectedBtn").addEventListener("click", () => {
  const selected = state.styles
    .filter(style => state.selected.has(style.id))
    .map(style => style.text);

  if (!selected.length) {
    notify("Select at least one style first.");
    return;
  }
  copyText(selected.join("\n"));
});

$("copyPreviewBtn").addEventListener("click", () => {
  copyText($("previewName").textContent);
});

$("favoriteBtn").addEventListener("click", () => {
  const name = $("previewName").textContent.trim();
  if (!name) return;

  if (state.favorites.includes(name)) {
    notify("Already in your favorites.");
    return;
  }

  state.favorites.unshift(name);
  state.favorites = state.favorites.slice(0, 100);
  store("primeFavorites", state.favorites);
  renderFavorites();
  notify("Added to favorites!");
});

$("clearFavoritesBtn").addEventListener("click", () => {
  if (!state.favorites.length) return;
  if (!confirm("Clear all saved favorites on this device?")) return;
  state.favorites = [];
  store("primeFavorites", state.favorites);
  renderFavorites();
});

$("historyBtn").addEventListener("click", () => {
  $("historyPanel").classList.toggle("hidden");
  renderHistory();
  $("historyPanel").scrollIntoView({ behavior: "smooth", block: "start" });
});

$("closeHistoryBtn").addEventListener("click", () => {
  $("historyPanel").classList.add("hidden");
});

$("clearHistoryBtn").addEventListener("click", () => {
  if (!confirm("Clear recent names on this device?")) return;
  state.history = [];
  store("primeHistory", state.history);
  renderHistory();
});

$("aboutBtn").addEventListener("click", () => {
  alert(
    "PRIME NAME GENERATOR\n\n" +
    "Create stylish names for gaming and social profiles.\n" +
    "Favorites and history are stored in this browser.\n\n" +
    "VIP payments and advertising are not activated yet."
  );
});

$("vipBtn").addEventListener("click", () => {
  alert("PRIME VIP is not available yet. Payments and membership verification must be configured first.");
});

$("year").textContent = new Date().getFullYear();

renderFavorites();
generateStyles();
