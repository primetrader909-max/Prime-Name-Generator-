
/*
 * Prime Name Generator
 * Google AdSense Integration
 */

const ADS_CONFIG = {
    enabled: false,

    publisherId: "ca-pub-XXXXXXXXXXXXXXXX",

    adSlots: {
        banner: "YOUR_BANNER_AD_SLOT",
        rectangle: "YOUR_RECTANGLE_AD_SLOT"
    }
};

function loadGoogleAds() {
    if (!ADS_CONFIG.enabled) {
        console.log("Ads are currently disabled.");
        return;
    }

    if (!ADS_CONFIG.publisherId.startsWith("ca-pub-")) {
        console.error("Invalid AdSense Publisher ID.");
        return;
    }

    const script = document.createElement("script");

    script.async = true;
    script.src =
        "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
        ADS_CONFIG.publisherId;

    script.crossOrigin = "anonymous";

    document.head.appendChild(script);
}

function showAd(containerId, slotId) {
    if (!ADS_CONFIG.enabled) return;

    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
        <ins class="adsbygoogle"
             style="display:block"
             data-ad-client="${ADS_CONFIG.publisherId}"
             data-ad-slot="${slotId}"
             data-ad-format="auto"
             data-full-width-responsive="true"></ins>
    `;

    try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (error) {
        console.error("Ad loading error:", error);
    }
}

window.PrimeAds = {
    loadGoogleAds,
    showAd
};
