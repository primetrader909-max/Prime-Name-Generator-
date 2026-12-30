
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
    "亗{n}亗", "乂{n}乂", "『{n}』", "ツ{n}ツ",
    "꧁{n}꧂", "{n}YT", "{n}OP", "Dark{n}",
    "Pro{n}", "Shadow{n}", "King{n}", "Ghost{n}",
    "Legend{n}", "Its{n}", "Real{n}", "{n}Plays",
    "{n}Gaming", "x{n}x", "The{n}", "Ultra{n}",
    "Mr{n}", "Elite{n}", "Fear{n}", "{n}X",
    "Savage{n}", "Venom{n}", "Alpha{n}", "Noob{n}",
    "Sniper{n}", "Official{n}"
  ],

  tiktok: [
    "its.{n}", "{n}.x", "real.{n}", "{n}.vibes",
    "hey.{n}", "not.{n}", "only.{n}", "{n}.era",
    "im.{n}", "{n}.daily", "the.{n}", "{n}xo",
    "{n}.clips", "{n}.editz", "just.{n}", "{n}.world",
    "your.{n}", "{n}._x", "{n}.tok", "whois.{n}",
    "{n}.live", "itz.{n}", "{n}.official", "{n}.hub",
    "itzme.{n}", "{n}.zone", "realx.{n}", "{n}.mood",
    "{n}.vibesx", "callme.{n}"
  ],

  youtube: [
    "{n} TV", "{n} Gaming", "Its {n}", "The {n} Show",
    "{n} Official", "{n} Studios", "{n} World",
    "{n} Plays", "{n} Zone", "{n} Central",
    "Real {n}", "{n} Network", "{n} Vlogs",
    "{n} Shorts", "{n} Hub", "Team {n}",
    "{n} Universe", "{n} Live", "Super {n}",
    "{n} Productions", "{n} Media", "{n} Nation",
    "{n} Channel", "Only {n}", "{n} Studio",
    "Daily {n}", "{n} Creations", "{n} Vision",
    "Next {n}", "TheReal {n}"
  ],

  instagram: [
    "its.{n}", "the.{n}", "{n}.xo", "{n}._",
    "real.{n}", "{n}.vibes", "hey.{n}", "{n}.diary",
    "{n}.world", "just.{n}", "{n}.jpg", "{n}.edit",
    "{n}.era", "only.{n}", "{n}.here", "im.{n}",
    "{n}.official", "{n}.life", "{n}.x", "your.{n}",
    "{n}.gram", "callme.{n}", "{n}.aesthetic",
    "{n}.dream", "itsme.{n}", "{n}.cloud",
    "{n}.angel", "{n}.mood", "whois.{n}", "{n}.archive"
  ]
};

const fancyFonts = [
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
  },
  {
    a:"ａ",b:"ｂ",c:"ｃ",d:"ｄ",e:"ｅ",f:"ｆ",g:"ｇ",
    h:"ｈ",i:"ｉ",j:"ｊ",k:"ｋ",l:"ｌ",m:"ｍ",n:"ｎ",
    o:"ｏ",p:"ｐ",q:"ｑ",r:"ｒ",s:"ｓ",t:"ｔ",u:"ｕ",
    v:"ｖ",w:"ｗ",x:"ｘ",y:"ｙ",z:"ｚ"
  }
];

function cleanName(value) {
  let result = String(value).trim();

  if (removeEmoji && removeEmoji.checked) {
    result = result.replace(
      /[\p{Extended_Pictographic}\uFE0F\u200D\u20E3]/gu,
      ""
    );
  }

  return result;
}

function fontify(value, font) {
  return [...value].map(char => {
    return font[char.toLowerCase()] || char;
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

function getBaseName() {
  return cleanName(nameInput?.value || "") || "Prime";
}

function generateNames() {
  const base = getBaseName();
  const patterns = templates[activeCat] || templates.gaming;

  generatedNames = [];

  patterns.forEach((pattern, index) => {
    const name = pattern.replace(/\{n\}/g, base);

    generatedNames.push(cleanName(name));

    if (index < fancyFonts.length) {
      generatedNames.push(cleanName(fontify(name, fancyFonts[index])));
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

    const copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.textContent = "Copy";

    copyButton.addEventListener("click", () => {
      copyText(name);
    });

    const selectButton = document.createElement("button");
    selectButton.type = "button";
    selectButton.textContent = selectedNames.has(name)
      ? "Selected ✓"
      : "Select";

    selectButton.addEventListener("click", () => {
      if (selectedNames.has(name)) {
        selectedNames.delete(name);
      } else {
        selectedNames.add(name);
      }

      renderNames();
    });

    item.append(label, copyButton, selectButton);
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
    showToast("Pehle name select karo");
    return;
  }

  try {
    await navigator.clipboard.writeText(value);
    showToast("Copied successfully!");
  } catch {
    const area = document.createElement("textarea");

    area.value = value;
    area.style.position = "fixed";
    area.style.opacity = "0";

    document.body.appendChild(area);
    area.select();

    const success = document.execCommand("copy");
    area.remove();

    showToast(success ? "Copied!" : "Copy nahi hua");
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

    document.querySelectorAll(".cat").forEach(item => {
      item.classList.toggle("active", item === button);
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
    showToast("Pehle names select karo");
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
    "Premium features are coming soon. Stay tuned for updates."
  );
}

document.getElementById("vipOpen")?.addEventListener("click", openVIP);
document.getElementById("vipOpen2")?.addEventListener("click", openVIP);

document.getElementById("favoritesBtn")?.addEventListener("click", () => {
  try {
    const favorites = JSON.parse(
      localStorage.getItem("primeFavorites") || "[]"
    );

    openModal(
      "Your Favorites",
      favorites.length ? favorites.join("\n") : "No favorites saved yet."
    );
  } catch {
    showToast("Favorites open nahi huay");
  }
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
    showToast("History open nahi hui");
  }
});

document.getElementById("moreBtn")?.addEventListener("click", () => {
  openModal(
    "More Features",
    "More PRIME Name Generator features are coming soon."
  );
});

document.getElementById("aboutBtn")?.addEventListener("click", () => {
  openModal(
    "About PRIME",
    "PRIME Name Generator creates stylish name ideas for gaming and social media."
  );
});

generateNames();
