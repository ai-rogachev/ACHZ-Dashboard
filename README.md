# ACZH Learning Tracker PWA

This project is a static, installable Progressive Web App built from the existing vanilla HTML application. It uses `localStorage` key `achz-tracker-v2` and does not add a backend or synchronization.

## Option A: run locally on Windows

1. Install Python 3 if it is not already installed.
2. Extract or keep the complete project folder together.
3. Double-click `start-local.bat`.
4. The app opens at `http://localhost:8000/`.
5. Wait for the browser to install and activate the Service Worker.
6. In Chrome or Edge, use the browser menu's Install or App option if available.

Opening `index.html` directly with `file://` is not supported by PWA features: Service Workers require HTTP or HTTPS. The local HTTP server uses `127.0.0.1`, keeps the server process on port 8000, and does not expose the app to your network.

Keep the console window open while using the app. Close that window to stop the server. If port 8000 is occupied, close the existing local server or edit `start-local.bat` to use another port, changing both the browser URL and `http.server` port consistently.

## Option B: deploy to GitHub Pages

1. Create or select a GitHub repository.
2. Upload `index.html`, `manifest.json`, `service-worker.js`, `start-local.bat`, `README.md`, and the `icons` folder.
3. Open repository **Settings**.
4. Open **Pages**.
5. Choose the repository branch and root folder as the deployment source.
6. Save and open the HTTPS URL GitHub Pages provides.

The app uses relative paths and remains compatible with repository subdirectory URLs such as `https://username.github.io/repository/`.

## Installation

Chrome and Edge may offer installation after the manifest and Service Worker are recognized. Use the browser menu's Install option. Not every browser or operating system creates a desktop shortcut. The app remains usable as a normal website.

## Offline use

Open the app once through localhost or GitHub Pages and allow the Service Worker to activate. Reload once, then close and reopen the app while the device is offline.

For localhost, the local HTTP server must remain running because it serves the app files. Internet access is optional only after the app and shell files are available locally. External HTTP links and Obsidian URIs may require internet or operating-system support.

## Data and backup warning

The app stores all tracker data under the existing browser key `achz-tracker-v2`. The Service Worker cache does not contain tracker data.

Browser storage is tied to origin. These contexts are separate:

- An old `file://` HTML page
- `http://localhost:8000/`
- `https://username.github.io/repository/`

Localhost and GitHub Pages also do not share data. Before moving between origins:

1. Export a complete backup from the old app.
2. Open the new app.
3. Restore the backup.
4. Verify plans, progress, schedule changes, and notes.

The app does not migrate or synchronize data automatically.
