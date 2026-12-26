# ACZH Learning Tracker

A lightweight, local-first Progressive Web App for managing personal learning plans and tracking learning progress.

ACZH Learning Tracker was created to solve a practical problem: keeping learning plans, schedules, progress, and study notes organized in one place.

The application works directly in the browser, supports offline usage after its initial load, and does not require an account or a backend.

## Features

- **Multiple learning plans** — import and manage independent learning plans.
- **Progress tracking** — track the status of individual learning activities.
- **Automatic scheduling** — calculate lesson dates based on module durations and a selected start date.
- **Schedule management** — reschedule a lesson and automatically shift subsequent lessons.
- **Learning pauses** — pause a plan and recalculate its schedule when learning resumes.
- **Calendar** — view scheduled lessons and navigate between dates.
- **Learning history** — keep a record of progress status changes.
- **Lesson notes** — attach text notes, web links, and Obsidian references to learning activities.
- **Backup and restore** — export and restore the complete tracker state.
- **Offline support** — use the installed application without an active internet connection after its initial load.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Progressive Web App (PWA)
- Service Worker
- Web App Manifest
- Browser localStorage
- JSON-based learning plan format

No build step, package manager, backend, or external runtime dependencies are required.

## Architecture

The application follows a client-side, local-first architecture.

- The application shell is served as static files.
- Learning plans are imported as JSON documents.
- The learning plan structure is kept separate from user-specific tracking data.
- Progress, schedule changes, pauses, notes, and history are stored locally in the browser.
- The Service Worker caches application resources for offline use.

There is no user authentication, cloud storage, or automatic synchronization between devices.

## Getting Started

### Run locally on Windows

1. Install Python 3.
2. Clone or download this repository.
3. Run `start-local.bat`.
4. Open `http://localhost:8000/` if it does not open automatically.
5. Allow the Service Worker to install and activate.
6. Install the application through your browser menu if supported.

### Run with Python on other platforms

From the repository directory, run:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open `http://localhost:8000/`.

### Deploy to GitHub Pages

The application can also be hosted as a static website using GitHub Pages.

1. Open repository **Settings**.
2. Navigate to **Pages**.
3. Select the `main` branch and root directory.
4. Save the settings and open the generated HTTPS URL.

The application uses relative paths and supports deployment under a repository subdirectory.

## Learning Plan Format

Learning plans are imported as JSON documents.

- [JSON Schema v1.1](ACHZ_Learning_Plan_Schema_v1.1.json)
- [Learning Plan Generator Prompt v1.1](ACHZ_Learning_Plan_Generator_Prompt_v1.1.md) (Russian)

The application supports learning plan formats 1.0 and 1.1. The published JSON Schema describes version 1.1.

## Data Storage and Backups

All tracker data is stored locally in the browser using `localStorage`.

Browser storage is isolated by origin. For example, `localhost` and a GitHub Pages deployment have separate storage.

Before switching to another origin or browser:

1. Export a complete tracker backup.
2. Open the application in the new environment.
3. Restore the backup.
4. Verify that your plans and progress have been transferred correctly.

The application does not synchronize data automatically.

## Project Background

This is an independent personal project developed through an AI-assisted engineering workflow.

My responsibilities included:

- Product concept and UX design
- Requirements definition and refinement
- Technology selection and technical decisions
- Reviewing implementation and validating functionality

AI coding agents were used to implement the application based on the requirements and technical direction.

The project is actively used by its creator and is published as a practical case of personal product development and AI-assisted software engineering.

## License

This project is licensed under the [MIT License](LICENSE).

## Project Status

Completed MVP. Further development will depend on feedback and validation of the project's usefulness to other learners.
