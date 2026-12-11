
const defaults = {
    defaultPosition: "next",
    alternatePosition: "end"
};

const $ = id => document.getElementById(id);

let statusTimer;

function showStatus(message) {
    clearTimeout(statusTimer);

    $("status").textContent = message;

    statusTimer = setTimeout(() => {
        $("status").textContent = "";
    }, 2500);
}

async function refreshShortcuts() {
    const commands = await chrome.commands.getAll();

    const primary = commands.find(
        c => c.name === "new-tab-next"
    );

    const secondary = commands.find(
        c => c.name === "new-tab-at-end"
    );

    $("primaryShortcut").textContent =
        primary?.shortcut || "Not assigned";

    $("secondaryShortcut").textContent =
        secondary?.shortcut || "Not assigned";
}

async function loadSettings() {
    const settings = await chrome.storage.local.get(defaults);

    document.querySelectorAll('input[type="radio"]')
        .forEach(input => {
            input.checked =
                settings[input.name] === input.value;
        });

    await refreshShortcuts();
}

document.querySelectorAll('input[type="radio"]')
    .forEach(input => {
        input.addEventListener("change", async () => {
            if (!input.checked) {
                return;
            }

            await chrome.storage.local.set({
                [input.name]: input.value
            });

            showStatus("Settings saved");
        });
    });

$("reset").addEventListener("click", async () => {
    await chrome.storage.local.set(defaults);

    await loadSettings();

    showStatus("Default positions restored");
});

$("shortcuts").addEventListener("click", async () => {
    await chrome.tabs.create({
        url: "chrome://extensions/shortcuts"
    });
});

$("setup").addEventListener("click", async () => {
    window.location.replace(
        chrome.runtime.getURL("welcome.html")
    );
});

window.addEventListener("focus", refreshShortcuts);

document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        refreshShortcuts();
    }
});

$("version").textContent =
    chrome.runtime.getManifest().version;

loadSettings();
