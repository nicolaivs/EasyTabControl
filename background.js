
const defaults = {
    defaultPosition: "next",
    alternatePosition: "end",
    setupCompleted: false
};

async function openWelcome() {
    await chrome.tabs.create({
        url: chrome.runtime.getURL("welcome.html")
    });
}

chrome.runtime.onInstalled.addListener(async () => {
    const settings = await chrome.storage.local.get(defaults);

    if (!settings.setupCompleted) {
        await openWelcome();
    }
});

chrome.action.onClicked.addListener(async () => {
    const settings = await chrome.storage.local.get(defaults);

    if (!settings.setupCompleted) {
        await openWelcome();
    } else {
        await chrome.runtime.openOptionsPage();
    }
});

chrome.commands.onCommand.addListener(async command => {
    const settings = await chrome.storage.local.get(defaults);

    if (!settings.setupCompleted) {
        await openWelcome();
        return;
    }

    switch (command) {
        case "new-tab-next":
            await openTab(settings.defaultPosition);
            break;

        case "new-tab-at-end":
            await openTab(settings.alternatePosition);
            break;
    }
});

async function openTab(position) {
    const [active] = await chrome.tabs.query({
        active: true,
        lastFocusedWindow: true
    });

    if (!active) {
        return;
    }

    const tabs = await chrome.tabs.query({
        windowId: active.windowId
    });

    const pinnedCount = tabs.filter(t => t.pinned).length;

    const index = position === "next"
        ? Math.max(pinnedCount, active.index + 1)
        : tabs.length;

    await chrome.tabs.create({
        windowId: active.windowId,
        active: true,
        index
    });
}
