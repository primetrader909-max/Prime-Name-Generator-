/* PRIME NAME GENERATOR
   Complete script.js replacement
   Existing HTML and CSS design ko preserve karein.
*/

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const $ = id => document.getElementById(id);

  const categories = {
    gaming: {
      title: "Gaming Style Names",
      names: [
        "亗 {n} 亗", "꧁༒ {n} ༒꧂", "乂 {n} 乂",
        "『{n}』", "{n} OP", "{n} Gaming",
        "{n} Plays", "{n} Clutch", "{n} Legend",
        "{n} Sniper", "Pro {n}", "Dark {n}",
        "{n} Killer", "{n} YT", "Its {n}",
        "{n} FF", "{n} BGMI", "{n} PUBG",
        "{n} Ghost", "{n} Shadow", "{n} X",
        "么{n}么", "{n} OnTop", "{n} Elite",
        "The {n} Gamer", "{n} Warrior",
        "{n} Hunter", "{n} King", "{n} V2",
        "亗 {n} OP", "乂Pro {n}乂"
      ]
    },

    youtube: {
      title: "YouTube Channel Names",
      names: [
        "{n} Gaming", "{n} Official", "{n} TV",
        "{n} Studios", "{n} Plays", "{n} Shorts",
        "{n} Live", "The {n} Show", "{n} World",
        "{n} Channel", "{n} Central", "{n} Hub",
        "{n} Productions", "{n} Clips", "{n} Nation",
        "Real {n}", "{n} Network", "{n} Zone",
        "{n} Originals", "{n} Daily", "Its {n} TV",
        "{n} Unfiltered", "{n} Universe", "{n} Studio",
        "{n} Spotlight", "{n} Reloaded", "Meet {n}",
        "The Real {n}", "{n} Vlogs", "{n} Creator",
        "{n} Entertainment"
      ]
    },

    tiktok: {
      title: "TikTok Creator Names",
      names: [
        "its{n}", "hey{n}", "the{n}", "{n}.xo",
        "{n}vibes", "{n}tok", "{n}daily",
        "{n}edits", "real.{n}", "{n}.era",
        "only{n}", "{n}glow", "{n}verse",
        "{n}clips", "not{n}", "{n}mood",
        "ur{n}", "{n}world", "{n}trend",
        "{n}aura", "just{n}", "{n}.live",
        "whois{n}", "{n}diary", "{n}wave",
        "itsme{n}", "{n}official", "{n}creator",
        "{n}studio", "the.real.{n}", "{n}vibes"
      ]
    },

    instagram: {
      title: "Instagram Username Ideas",
      names: [
        "its.{n}", "the.{n}", "{n}.jpg",
        "{n}.diary", "{n}.vibes", "{n}.xo",
        "hey.{n}", "real.{n}", "{n}.visuals",
        "{n}.daily", "{n}.aesthetic", "{n}.era",
        "{n}.lens", "{n}.moments", "{n}.muse",
        "by.{n}", "{n}.world", "{n}.glow",
        "{n}.life", "{n}.archive", "just.{n}",
        "{n}.verse", "{n}.frames", "{n}.studio",
        "iam.{n}", "{n}.notes", "{n}.space",
        "only.{n}", "{n}.official", "itsme.{n}",
        "{n}.gallery"
      ]
    },

    video: {
      title: "Video Creator Names",
      names: [
        "{n} Edits", "{n} Productions", "{n} Visuals",
        "{n} Motion", "{n} Films", "{n} Studio",
        "{n} Reels", "{n} Creator", "{n} Media",
        "{n} Effects", "{n} Clips", "{n} Frames",
        "{n} Cinematic", "{n} Cut", "{n} Montage",
        "Made by {n}", "Edited by {n}", "{n} Works",
        "{n} Motion FX", "{n} Creative",
        "{n} Video Lab", "{n} Scene",
        "{n} Highlights", "{n} Premiere",
        "{n} Productions HQ", "{n} Visual Lab",
        "{n} Reels Studio", "{n} Film House",
        "The {n} Edit", "{n} Media House",
        "{n} Short Films"
      ]
    },

    cool: {
      title: "Cool Name Ideas",
      names: [
        "Nova {n}", "Ghost {n}", "Blaze {n}",
        "Frost {n}", "Echo {n}", "Rogue {n}",
        "Storm {n}", "Ace {n}", "Viper {n}",
        "Zen {n}", "Onyx {n}", "Shadow {n}",
        "Ultra {n}", "Neo {n}", "Prime {n}",
        "{n} Nova", "{n} Core", "{n} Orbit",
        "{n} Legend", "{n} Zenith", "{n} Phantom",
        "{n} Vision", "{n} Eclipse", "{n} Pulse",
        "{n} Titan", "{n} Infinity", "{n} Rebel",
        "{n} Apex", "{n} Cosmos", "{n} Velocity",
        "Royal {n}"
      ]
    }
  };

  const fonts = [
    ["abcdefghijklmnopqrstuvwxyz",
     "𝒶𝒷𝒸𝒹𝑒𝒻𝑔𝒽𝒾𝒿𝓀𝓁𝓂𝓃𝑜𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏"],
    ["abcdefghijklmnopqrstuvwxyz",
     "𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫"],
    ["abcdefghijklmnopqrstuvwxyz",
     "𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇"],
    ["abcdefghijklmnopqrstuvwxyz",
     "ａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚ"]
  ];

  let activeCategory = "gaming";
  let results = [];
  let selected = new Set();
  let favorites = readStorage("primeFavorites");
  let history = readStorage("primeHistory");

  function readStorage(key) {
    try {
      const data = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }

  function getName() {
    const input = $("nameInput") ||
      document.querySelector('input[placeholder*="naam" i]') ||
      document.querySelector('input[placeholder*="name" i]');

    return ((input?.value || "").trim() || "PRIME")
      .replace(/[<>]/g, "").slice(0, 40);
  }

  function removeEmoji(text) {
    return text
      .replace(/\p{Extended_Pictographic}/gu, "")
      .replace(/[\uFE0F\u200D\u20E3]/g, "")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function stylize(text, index) {
    if (index % 4 === 0) return text;

    const font = fonts[index % fonts.length];
    const letters = [...font[0]];
    const replacements = [...font[1]];

    return [...text].map(char => {
      const pos = letters.indexOf(char.toLowerCase());
      if (pos < 0) return char;

      const result = replacements[pos] || char;
      return char === char.toUpperCase()
        ? result.toUpperCase()
        : result;
    }).join("");
  }

  function isEmojiRemovalOn() {
    const checkbox = $("removeEmoji") ||
      document.querySelector('input[type="checkbox"][name*="emoji" i]');

    return Boolean(checkbox?.checked);
  }

  function getResultsContainer() {
    return $("stylesList") ||
      $("resultsList") ||
      $("results") ||
      $("nameResults") ||
      $("generatedNames") ||
      document.querySelector(".styles-list") ||
      document.querySelector(".results-list") ||
      document.querySelector(".results-grid") ||
      document.querySelector("#resultsContainer");
  }

  function showToast(message) {
    let toast = $("toast");

    if (!toast) {
      toast = document.createElement("div");
      toast.id = "primeToast";
      toast.setAttribute("role", "status");
      toast.style.cssText =
        "position:fixed;bottom:22px;left:50%;transform:translateX(-50%);" +
        "z-index:99999;padding:12px 18px;border-radius:12px;" +
        "background:#222;color:white;max-width:90%;text-align:center;";
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.style.display = "block";

    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => {
      toast.style.display = "none";
    }, 1800);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const area = document.createElement("textarea");
        area.value = text;
        area.style.position = "fixed";
        area.style.left = "-9999px";
        document.body.appendChild(area);
        area.select();

        const success = document.execCommand("copy");
        area.remove();

        if (!success) throw new Error("Copy failed");
      }

      showToast("Name copied!");
    } catch {
      showToast("Copy nahi hua. Name ko select karke copy karo.");
    }
  }

  function categoryButtons() {
    return [...document.querySelectorAll(
      "[data-category], [data-cat], .cat, .category-btn, .category-button"
    )].filter(button => button.tagName === "BUTTON" ||
      button.getAttribute("role") === "button");
  }

  function detectCategory(button) {
    const raw = [
      button.dataset.category,
      button.dataset.cat,
      button.getAttribute("aria-label"),
      button.textContent
    ].filter(Boolean).join(" ").toLowerCase();

    if (raw.includes("instagram")) return "instagram";
    if (raw.includes("youtube")) return "youtube";
    if (raw.includes("tiktok")) return "tiktok";
    if (raw.includes("video") || raw.includes("creator") ||
        raw.includes("reels") || raw.includes("film")) return "video";
    if (raw.includes("gaming") || raw.includes("gamer")) return "gaming";
    if (raw.includes("cool")) return "cool";

    return null;
  }

  function updateCategoryButtons() {
    categoryButtons().forEach(button => {
      const category = detectCategory(button);
      const active = category === activeCategory;

      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function findButton(ids, words) {
    for (const id of ids) {
      const element = $(id);
      if (element) return element;
    }

    return [...document.querySelectorAll("button, [role='button']")]
      .find(element => {
        const text = element.textContent.trim().toLowerCase();
        return words.some(word => text === word ||
          text.includes(word));
      }) || null;
  }

  function render() {
    const container = getResultsContainer();

    if (!container) {
      showToast("Results area nahi mila. HTML check karna hoga.");
      return;
    }

    const category = categories[activeCategory] || categories.gaming;
    const baseName = getName();

    results = category.names.map((template, index) => {
      let name = template.replace(/\{n\}/g, baseName);
      name = stylize(name, index);

      if (isEmojiRemovalOn()) name = removeEmoji(name);

      return name;
    });

    selected.clear();
    container.replaceChildren();

    results.forEach((name, index) => {
      const row = document.createElement("div");
      row.className = "style";

      const number = document.createElement("span");
      number.className = "num";
      number.textContent = String(index + 1).padStart(2, "0");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.setAttribute("aria-label", "Select name " + (index + 1));

      checkbox.addEventListener("change", () => {
        if (checkbox.checked) selected.add(index);
        else selected.delete(index);
      });

      const text = document.createElement("span");
      text.className = "result";
      text.textContent = name;

      const copy = document.createElement("button");
      copy.type = "button";
      copy.className = "copy";
      copy.textContent = "Copy";
      copy.addEventListener("click", () => copyText(name));

      row.append(number, checkbox, text, copy);
      container.appendChild(row);
    });

    const title = $("listTitle") || $("resultsTitle");
    if (title) title.textContent = category.title;

    const count = $("count") || $("resultsCount");
    if (count) count.textContent = String(results.length);

    const preview = $("previewText") || $("namePreview");
    if (preview) preview.textContent = results[0] || baseName;

    updateCategoryButtons();

    history.unshift({
      name: baseName,
      category: activeCategory,
      time: Date.now()
    });

    history = history.slice(0, 50);
    saveStorage("primeHistory", history);
  }

  // Category selection works with both data-cat and data-category.
  document.addEventListener("click", event => {
    const button = event.target.closest(
      "[data-category], [data-cat], .cat, .category-btn, .category-button"
    );

    if (!button) return;

    const category = detectCategory(button);
    if (!category || !categories[category]) return;

    event.preventDefault();
    activeCategory = category;
    render();
  });

  // Generate button.
  const generateButton = findButton(
    ["generateBtn", "generateNames", "generateButton"],
    ["generate names", "generate my names", "generate"]
  );

  if (generateButton) {
    generateButton.addEventListener("click", event => {
      event.preventDefault();
      render();
      showToast("New names generated!");
    });
  }

  // Live name preview.
  const nameInput = $("nameInput") ||
    document.querySelector('input[placeholder*="naam" i]') ||
    document.querySelector('input[placeholder*="name" i]');

  if (nameInput) {
    nameInput.addEventListener("input", render);
    nameInput.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        render();
      }
    });
  }

  // Emoji removal.
  const emojiCheckbox = $("removeEmoji") ||
    document.querySelector('input[type="checkbox"][name*="emoji" i]');

  if (emojiCheckbox) emojiCheckbox.addEventListener("change", render);

  // Copy preview.
  const copyPreview = findButton(
    ["copyPreview", "copyName"],
    ["copy name", "copy preview"]
  );

  if (copyPreview) {
    copyPreview.addEventListener("click", () => {
      const preview = $("previewText") || $("namePreview");
      copyText(preview?.textContent || results[0] || getName());
    });
  }

  // Select all names.
  const selectAll = findButton(
    ["selectAll"],
    ["select all"]
  );

  if (selectAll) {
    selectAll.addEventListener("click", () => {
      const container = getResultsContainer();
      if (!container) return;

      container.querySelectorAll('input[type="checkbox"]')
        .forEach((box, index) => {
          box.checked = true;
          selected.add(index);
        });

      showToast("All names selected!");
    });
  }

  // Copy all generated names.
  const copyAll = findButton(
    ["copyAll", "copySelected"],
    ["copy all", "copy selected"]
  );

  if (copyAll) {
    copyAll.addEventListener("click", () => {
      const names = selected.size
        ? [...selected].sort((a, b) => a - b).map(i => results[i])
        : results;

      if (names.length) copyText(names.join("\n"));
      else showToast("Pehle names generate karo.");
    });
  }

  // Clear selection.
  const clearButton = findButton(
    ["clearSelected", "clearSelection"],
    ["clear selected", "clear"]
  );

  if (clearButton) {
    clearButton.addEventListener("click", () => {
      selected.clear();

      const container = getResultsContainer();
      container?.querySelectorAll('input[type="checkbox"]')
        .forEach(box => box.checked = false);

      showToast("Selection cleared!");
    });
  }

  // Save current preview as a favorite.
  const favoritesButton = findButton(
    ["favoritesBtn", "favoriteBtn"],
    ["favorites", "add to favorites"]
  );

  if (favoritesButton) {
    favoritesButton.addEventListener("click", () => {
      const preview = $("previewText") || $("namePreview");
      const value = preview?.textContent || results[0] || getName();

      if (!favorites.includes(value)) {
        favorites.unshift(value);
        favorites = favorites.slice(0, 100);
        saveStorage("primeFavorites", favorites);
      }

      showToast("Saved to favorites!");
    });
  }

  // Safe startup. No automatic clicks on unrelated buttons.
  updateCategoryButtons();
  render();

  console.log("PRIME Name Generator JavaScript loaded.");
});
