
"use strict";

/*
 * PRIME Name Generator advertising setup.
 *
 * This file only manages placeholder slots.
 * To display real ads:
 * 1. Apply to an advertising network such as Google AdSense.
 * 2. Get approval for your website.
 * 3. Add the publisher/client ID and approved ad-unit details.
 * 4. Follow the provider's policies and consent requirements.
 *
 * Never insert a made-up publisher ID.
 * Never click your own ads to earn money.
 */

document.addEventListener("DOMContentLoaded", () => {
  const slots = document.querySelectorAll("[data-ad-slot]");

  slots.forEach((slot) => {
    slot.setAttribute("aria-label", "Advertisement placeholder");

    if (!slot.querySelector(".ad-label")) {
      const label = document.createElement("span");
      label.className = "ad-label";
      label.textContent = "ADVERTISEMENT";
      slot.appendChild(label);
    }

    if (!slot.querySelector(".ad-content")) {
      const content = document.createElement("div");
      content.className = "ad-content";
      content.textContent = "Ad placement ready for approved network setup.";
      slot.appendChild(content);
    }
  });
});
