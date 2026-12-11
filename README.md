# Easy Tab Control

A lightweight Chrome extension that lets you decide **where new tabs open**: right next to the tab you are on, or at the end of the tab bar. It does this with keyboard shortcuts, and it needs no access to your browsing data.

## Features

- **Two keyboard shortcuts, two positions.** Use a primary and a secondary shortcut, and give each one its own position:
  - **Next to the active tab**
  - **At the end of the tab bar**
- **Respects pinned tabs.** A tab opened "next to" the active tab is never placed among your pinned tabs.
- **Guided setup.** A welcome page walks you through assigning shortcuts and detects them automatically once they are set.
- **Settings save automatically.** You can switch positions, restore defaults or run the setup again at any time.
- **Leaves the "+" button alone.** The new tab button in the tab bar keeps Chrome's normal behavior.
- **Follows your theme.** The setup and settings pages support light and dark mode.

## Privacy by design

Easy Tab Control requests only the `storage` permission, which it uses to save your position settings locally.

- No access to browsing history
- No access to website content
- No analytics or tracking
- No external connections

## Installation

### From source (developer mode)

1. Clone or download this repository:
   ```sh
   git clone https://github.com/nicolaivs/EasyTabControl.git
   ```
2. Open `chrome://extensions` in Chrome (or another Chromium-based browser).
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the project folder.
5. The welcome page opens automatically so you can finish setup.

## Setup

Chrome does not let extensions take over built-in shortcuts such as `Ctrl+T` on their own, so you assign them yourself on the welcome page:

1. Click **Configure keyboard shortcuts**. This opens `chrome://extensions/shortcuts`.
2. Assign shortcuts to the two Easy Tab Control commands:

   | Command | Recommended shortcut | Default position |
   | --- | --- | --- |
   | Open primary new tab | `Ctrl+T` | Next to the active tab |
   | Open alternative new tab | `Ctrl+Y` (suggested by default) | At the end of the tab bar |

3. Go back to the welcome page. Your shortcuts are detected automatically.
4. Confirm that you have reviewed your shortcuts, then click **Complete setup**.

> **Note:** Assigning `Ctrl+T` or `Ctrl+Y` may replace an existing browser shortcut. `Ctrl+Y` is often used for Redo, for example.

Until setup is complete, pressing a shortcut or clicking the toolbar icon opens the welcome page instead of a new tab.

## Usage

- Press your **primary shortcut** to open a new tab at its configured position.
- Press your **secondary shortcut** to open a new tab at its configured position.
- Click the **Easy Tab Control toolbar icon** to open the settings page, where you can:
  - choose the position for each shortcut
  - jump to Chrome's shortcut settings
  - restore the default positions
  - run the setup again

## Project structure

| File | Purpose |
| --- | --- |
| `manifest.json` | Extension manifest (Manifest V3): permissions, commands and pages |
| `background.js` | Service worker that handles shortcuts, the toolbar icon and tab placement |
| `welcome.html` / `welcome.js` | First-run setup page |
| `options.html` / `options.js` | Settings page |

There is no build step. The extension is plain HTML, CSS and JavaScript.

## Contributing

Issues and pull requests are welcome. To test a change, edit the files and click the reload button for Easy Tab Control on `chrome://extensions`.

## License

Released under the [MIT License](LICENSE).
