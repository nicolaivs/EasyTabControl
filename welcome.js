
const $ = id => document.getElementById(id);

let bothAssigned = false;
let lastConfiguration = null;

function updateButton() {
    $("complete").disabled =
        !bothAssigned || !$("confirm").checked;

    $("status").textContent = !bothAssigned
        ? "Assign both keyboard shortcuts to continue."
        : !$("confirm").checked
            ? "Please confirm your keyboard configuration."
            : "Ready to complete setup.";
}

function updateShortcut(prefix, command) {
    const assigned = Boolean(command?.shortcut);

    $(`${prefix}Shortcut`).textContent =
        command?.shortcut || "Not assigned";

    $(`${prefix}Status`).textContent =
        assigned ? "Assigned" : "Not assigned";

    $(`${prefix}Status`).classList.toggle(
        "assigned",
        assigned
    );

    return assigned;
}

async function refreshShortcuts() {
    const commands = await chrome.commands.getAll();

    const primary = commands.find(
        c => c.name === "new-tab-next"
    );

    const secondary = commands.find(
        c => c.name === "new-tab-at-end"
    );

    const primaryAssigned =
        updateShortcut("primary", primary);

    const secondaryAssigned =
        updateShortcut("secondary", secondary);

    bothAssigned =
        primaryAssigned && secondaryAssigned;

    const configuration = JSON.stringify([
        primary?.shortcut || "",
        secondary?.shortcut || ""
    ]);

    if (configuration !== lastConfiguration) {
        $("confirm").checked = false;
        lastConfiguration = configuration;
    }

    updateButton();
}

$("configure").addEventListener("click", async () => {
    await chrome.tabs.create({
        url: "chrome://extensions/shortcuts"
    });
});

$("confirm").addEventListener("change", updateButton);

$("complete").addEventListener("click", async () => {
    await refreshShortcuts();

    if (!bothAssigned || !$("confirm").checked) {
        return;
    }

    await chrome.storage.local.set({
        setupCompleted: true
    });

    window.location.replace(
        chrome.runtime.getURL("options.html")
    );
});

window.addEventListener("focus", refreshShortcuts);

document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        refreshShortcuts();
    }
});

refreshShortcuts();

async function refreshPositions() {
    const settings = await chrome.storage.local.get({
        defaultPosition: "next",
        alternatePosition: "end"
    });

    const describe = position => position === "next"
        ? "Open a new tab next to the active tab."
        : "Open a new tab at the end of the tab bar.";

    $("primaryDescription").textContent =
        describe(settings.defaultPosition);

    $("secondaryDescription").textContent =
        describe(settings.alternatePosition);
}

refreshPositions();