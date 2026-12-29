
const nameInput = document.getElementById("nameInput");
const generateBtn = document.getElementById("generateBtn");
const results = document.getElementById("results");

const styles = [
    {
        name: "Bold",
        convert: s => unicode(s, 0x1D5D4, 0x1D5EE, 0x1D7EC)
    },
    {
        name: "Bold Italic",
        convert: s => unicode(s, 0x1D468, 0x1D482, 0x1D7EC)
    },
    {
        name: "Italic",
        convert: s => unicode(s, 0x1D434, 0x1D44E, 0x1D7EC)
    },
    {
        name: "Script",
        convert: s => unicode(s, 0x1D4D0, 0x1D4EA, 0x1D7EC)
    },
    {
        name: "Bold Script",
        convert: s => unicode(s, 0x1D4D0, 0x1D4EA, 0x1D7EC)
    },
    {
        name: "Double Struck",
        convert: s => unicode(s, 0x1D538, 0x1D552, 0x1D7D8)
    },
    {
        name: "Monospace",
        convert: s => unicode(s, 0x1D670, 0x1D68A, 0x1D7F6)
    },
    {
        name: "Sans Bold",
        convert: s => unicode(s, 0x1D5D4, 0x1D5EE, 0x1D7EC)
    },
    {
        name: "Fraktur",
        convert: s => mapLetters(s, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
            "𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷")
    },
    {
        name: "Small Caps",
        convert: s => mapLetters(s,
            "abcdefghijklmnopqrstuvwxyz",
            "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ")
    },
    {
        name: "Circled",
        convert: s => mapLetters(s,
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
            "ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ")
    },
    {
        name: "Squared",
        convert: s => mapLetters(s,
            "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
            "🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉")
    },
    {
        name: "Royal",
        convert: s => `♛ ${s} ♛`
    },
    {
        name: "Crown",
        convert: s => `♔ ${s} ♔`
    },
    {
        name: "Gaming",
        convert: s => `꧁༒ ${s} ༒꧂`
    },
    {
        name: "Shadow",
        convert: s => `『${s}』`
    },
    {
        name: "Star",
        convert: s => `★彡 ${s} 彡★`
    },
    {
        name: "Diamond",
        convert: s => `◆ ${s} ◆`
    },
    {
        name: "Angel",
        convert: s => `꧁ঔৣ ${s} ঔৣ꧂`
    },
    {
        name: "Heart",
        convert: s => `♡ ${s} ♡`
    },
    {
        name: "Aesthetic",
        convert: s => `✧･ﾟ ${s} ･ﾟ✧`
    },
    {
        name: "Minimal",
        convert: s => `『 ${s} 』`
    },
    {
        name: "Fire",
        convert: s => `🔥 ${s} 🔥`
    },
    {
        name: "Magic",
        convert: s => `༺ ${s} ༻`
    },
    {
        name: "Elite",
        convert: s => `乂 ${s} 乂`
    },
    {
        name: "Premium",
        convert: s => `♕『${s}』♕`
    }
];

function unicode(text, upper, lower, digits) {
    return mapLetters(
        text,
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
        Array.from({length:26}, (_,i) => String.fromCodePoint(upper+i)).join("") +
        Array.from({length:26}, (_,i) => String.fromCodePoint(lower+i)).join("") +
        Array.from({length:10}, (_,i) => String.fromCodePoint(digits+i)).join("")
    );
}

function mapLetters(text, source, target) {
    return Array.from(text).map(char => {
        const index = source.indexOf(char);
        return index >= 0 ? Array.from(target)[index] : char;
    }).join("");
}

function generateNames() {
    const name = nameInput.value.trim();

    if (!name) {
        alert("Please enter your name first!");
        nameInput.focus();
        return;
    }

    results.innerHTML = "";

    styles.forEach(style => {
        const card = document.createElement("div");
        card.className = "name-card";

        const label = document.createElement("div");
        label.className = "style-label";
        label.textContent = style.name;

        const output = document.createElement("div");
        output.className = "name-style";
        output.textContent = style.convert(name);

        const copy = document.createElement("button");
        copy.className = "copy-btn";
        copy.type = "button";
        copy.textContent = "📋 Copy";

        copy.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(output.textContent);
                copy.textContent = "✓ Copied!";
                setTimeout(() => {
                    copy.textContent = "📋 Copy";
                }, 1500);
            } catch {
                alert("Please copy this name manually.");
            }
        });

        card.append(label, output, copy);
        results.appendChild(card);
    });
}

generateBtn.addEventListener("click", generateNames);

nameInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        generateNames();
    }
});
