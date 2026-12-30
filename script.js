
"use strict";

const nameInput = document.getElementById("nameInput");
const removeEmoji = document.getElementById("removeEmoji");
const generateBtn = document.getElementById("generateBtn");
const stylesList = document.getElementById("stylesList");
const listTitle = document.getElementById("listTitle");
const count = document.getElementById("count");
const previewText = document.getElementById("previewText");
const toast = document.getElementById("toast");

let activeCat = "gaming";
let generatedNames = [];
let selectedNames = new Set();

const templates = {
  gaming: [
    "亗{n}亗", "乂{n}乂", "『{n}』", "꧁{n}꧂",
    "{n}OP", "{n}Clutch", "Dark{n}", "Ghost{n}",
    "Pro{n}", "{n}Slayer", "{n}Sniper", "{n}Legend",
    "{n}Gaming", "{n}Plays", "King{n}", "x{n}x",
    "{n}Reaper", "{n}Phantom", "Its{n}", "Real{n}",
    "{n}Ace", "NoMercy{n}", "{n}Destroyer",
    "Elite{n}", "{n}OnTop", "Savage{n}",
    "{n}Warrior", "Alpha{n}", "{n}Hunter", "Venom{n}"
  ],

  tiktok: [
    "its.{n}", "{n}.xo", "hey.{n}", "{n}.vibes",
    "not.{n}", "{n}._", "whois.{n}", "im.{n}",
    "{n}.luv", "{n}.era", "only.{n}", "{n}.444",
    "itz.{n}", "{n}.priv", "real.{n}", "{n}.jpg",
    "callme.{n}", "{n}.szn", "{n}xoxo", "ur.{n}",
    "{n}.wrld", "{n}.daily", "just.{n}", "{n}.tok",
    "{n}.core", "{n}.angel", "{n}.mood", "luv.{n}",
    "{n}.online", "the.{n}", "{n}.star", "{n}.edit"
  ],

  youtube: [
    "{n} Gaming", "{n} Plays", "{n} Shorts",
    "{n} Vlogs", "{n} Studios", "{n} Productions",
    "The {n} Show", "{n} Entertainment", "{n} Live",
    "{n} Official", "{n} TV", "{n} Creates",
    "{n} Adventures", "{n} Reacts", "{n} Tutorials",
    "{n} Highlights", "{n} Universe", "Daily {n}",
    "Team {n}", "{n} Central", "{n} Media",
    "{n} World", "{n} Channel", "{n} Zone",
    "TheReal{n}", "{n} Unfiltered", "{n} Network",
    "{n} Reviews", "{n} Studio", "{n} Spotlight"
  ],

  instagram: [
    "its.{n}", "{n}.jpg", "{n}.diary", "the.{n}",
    "{n}.archive", "{n}.aesthetic", "real.{n}",
    "{n}.vibes", "{n}.daily", "hey.{n}", "im.{n}",
    "{n}.era", "{n}.world", "{n}.studio", "by.{n}",
    "{n}.frames", "{n}.mood", "{n}.visuals",
    "only.{n}", "{n}.online", "{n}.here",
    "lifeof.{n}", "{n}.notes", "{n}.gallery",
    "{n}.jpgx", "{n}.stories", "{n}.space",
    "{n}.diaries", "madeby.{n}", "{n}.lens"
  ]
};

const fancyMaps = [
  {
    a:"𝒶",b:"𝒷",c:"𝒸",d:"𝒹",e:"ℯ",f:"𝒻",g:"ℊ",
    h:"𝒽",i:"𝒾",j:"𝒿",k:"𝓀",l:"𝓁",m:"𝓂",n:"𝓃",
    o:"ℴ",p:"𝓅",q:"𝓆",r:"𝓇",s:"𝓈",t:"𝓉",u:"𝓊",
    v:"𝓋",w:"𝓌",x:"𝓍",y:"𝓎",z:"𝓏"
  },
  {
    a:"𝕒",b:"𝕓",c:"𝕔",d:"𝕕",e:"𝕖",f:"𝕗",g:"𝕘",
    h:"𝕙",i:"𝕚",j:"𝕛",k:"𝕜",l:"𝕝",m:"𝕞",n:"𝕟",
    o:"𝕠",p:"𝕡",q:"𝕢",r:"𝕣",s:"𝕤",t:"𝕥",u:"𝕦",
    v:"𝕧",w:"𝕨",x:"𝕩",y:"𝕪",z:"𝕫"
  }
];

function cleanName(value) {
  let result = String(value);

  if (removeEmoji && removeEmoji.checked) {
    result = result.replace(
      /[\p{Extended_Pictographic}\p{Emoji_Presentation}\uFE0F\u200D\u20E3]/gu,
      ""
    );
  }

  return result.trim();
}

function getBaseName() {
  return cleanName(nameInput?.value || "") || "Prime";
}

function makeFancy(text, map) {
  return [...text].map(char => {
    return map[char.toLowerCase()] || char;
  }).join("");
}

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.style.display = "block";

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.style.display = "none";
  }, 2200);
}

function generateNames() {
  const base = getBaseName();
  const patterns = templates[activeCat] || templates.gaming;

  generatedNames = [];

  patterns.forEach((pattern, index) => {
    const name = cleanName(pattern.replace(/\{n\}/g, base));

    if (name) generatedNames.push(name);

    if (index < fancyMaps.length) {
      const fancy = cleanName(makeFancy(name, fancyMaps[index]));
      if (fancy) generatedNames.push(fancy);
    }
  });

  generatedNames = [...new Set(generatedNames)];
  selectedNames.clear();

  renderNames();
}

function renderNames() {
  if (!stylesList) return;

  stylesList.innerHTML = "";

  generatedNames.forEach(name => {
    const item = document.createElement("div");
    item.className = "name-item";

    const label = document.createElement("span");
    label.textContent = name;
    label.style.flex = "1";
    label.style.overflowWrap = "anywhere";

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.textContent = "Copy";
    copyBtn.addEventListener("click", () => copyText(name));

    const selectBtn = document.createElement("button");
    selectBtn.type = "button";
    selectBtn.textContent = selectedNames.has(name)
      ? "Selected ✓" : "Select";

    selectBtn.addEventListener("click", () => {
      if (selectedNames.has(name)) {
        selectedNames.delete(name);
      } else {
        selectedNames.add(name);
      }

      renderNames();
    });

    item.append(label, copyBtn, selectBtn);
    stylesList.appendChild(item);
  });

  if (count) count.textContent = generatedNames.length;

  if (listTitle) {
    listTitle.textContent =
      activeCat.charAt(0).toUpperCase() +
      activeCat.slice(1) + " Names";
  }

  updatePreview();
}

function updatePreview() {
  if (previewText) {
    previewText.textContent =
      [...selectedNames].join("\n") ||
      generatedNames[0] ||
      "";
  }
}

async function copyText(value) {
  if (!value) {
    showToast("No name to copy");
    return;
  }

  try {
    await navigator.clipboard.writeText(value);
    showToast("Copied successfully!");
  } catch {
    const area = document.createElement("textarea");
    area.value = value;
    document.body.appendChild(area);
    area.select();

    const success = document.execCommand("copy");
    area.remove();

    showToast(success ? "Copied!" : "Copy failed");
  }

  try {
    const history = JSON.parse(
      localStorage.getItem("primeHistory") || "[]"
    );

    history.push(value);

    localStorage.setItem(
      "primeHistory",
      JSON.stringify(history.slice(-50))
    );
  } catch {}
}

document.querySelectorAll(".cat").forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.cat;

    if (!templates[category]) return;

    activeCat = category;

    document.querySelectorAll(".cat").forEach(btn => {
      btn.classList.toggle("active", btn === button);
    });

    generateNames();
  });
});

generateBtn?.addEventListener("click", generateNames);
nameInput?.addEventListener("input", generateNames);
removeEmoji?.addEventListener("change", generateNames);

document.getElementById("selectAll")?.addEventListener("click", () => {
  selectedNames = new Set(generatedNames);
  renderNames();
});

document.getElementById("clearSelected")?.addEventListener("click", () => {
  selectedNames.clear();
  renderNames();
});

document.getElementById("copySelected")?.addEventListener("click", () => {
  if (selectedNames.size) {
    copyText([...selectedNames].join("\n"));
  } else {
    showToast("Select names first");
  }
});

document.getElementById("copyPreview")?.addEventListener("click", () => {
  copyText(previewText?.textContent || "");
});

function openModal(titleText, bodyText) {
  const modal = document.getElementById("modal");

  const title = document.getElementById("modalTitle");
  const body = document.getElementById("modalBody");

  if (title) title.textContent = titleText;
  if (body) body.textContent = bodyText;
  if (modal) modal.style.display = "flex";
}

document.getElementById("closeModal")?.addEventListener("click", () => {
  const modal = document.getElementById("modal");
  if (modal) modal.style.display = "none";
});

function openVIP() {
  openModal(
    "PRIME VIP",
    "Premium features are coming soon."
  );
}

document.getElementById("vipOpen")?.addEventListener("click", openVIP);
document.getElementById("vipOpen2")?.addEventListener("click", openVIP);

document.getElementById("favoritesBtn")?.addEventListener("click", () => {
  openModal(
    "Favorites",
    "Select names to copy them. Favorite saving needs a separate save button."
  );
});

document.getElementById("historyBtn")?.addEventListener("click", () => {
  try {
    const history = JSON.parse(
      localStorage.getItem("primeHistory") || "[]"
    );

    openModal(
      "Recent History",
      history.length ? history.slice(-10).reverse().join("\n") :
      "No history yet."
    );
  } catch {
    showToast("History unavailable");
  }
});

document.getElementById("moreBtn")?.addEventListener("click", () => {
  openModal("More Features", "More features coming soon.");
});

document.getElementById("aboutBtn")?.addEventListener("click", () => {
  openModal(
    "About PRIME",
    "PRIME Name Generator creates names for gaming and social media."
  );
});

generateNames();
