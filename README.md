# ACHZ Learning Tracker

A lightweight, local-first Progressive Web App for managing personal learning plans and tracking learning progress.

ACHZ Learning Tracker was created to solve a practical problem: keeping learning plans, schedules, progress, and study notes organized in one place.

The application works directly in the browser, supports offline usage after its initial load, and does not require an account or a backend.

## How to Create and Use a Learning Plan

The tracker does not generate learning plans itself. A plan is created separately with an AI assistant using the provided prompt and JSON Schema, then imported into ACHZ Learning Tracker.

### 1. Download the plan-generation files

Choose the prompt language and download both files:

- **Prompt:** [English](ACHZ_Learning_Plan_Generator_Prompt_EN_v1.1.md) | [Русский](ACHZ_Learning_Plan_Generator_Prompt_RU_v1.1.md)
- **[Learning Plan JSON Schema v1.1](ACHZ_Learning_Plan_Schema_v1.1.json)**

The prompt describes how the AI should design the plan and format its response. The JSON Schema defines the required structure of the resulting plan.

### 2. Generate a learning plan with an AI assistant

1. Start a conversation with an AI assistant that supports file uploads.
2. Upload the selected prompt and the JSON Schema.
3. Describe what you want to learn or achieve. Include your current skill level, practical goal, available study time, and any relevant constraints.
4. Ask the assistant to follow the prompt and return a learning plan that conforms to the supplied schema.
5. If the assistant asks essential clarification questions, answer them before requesting the final plan.

The expected result is a single JSON object. Save it as a `.json` file. Do not save the prompt or the schema as the learning plan.

### 3. Import the generated plan into ACHZ Learning Tracker

1. Open ACHZ Learning Tracker.
2. Use the plan import function and select the generated `.json` file.
3. Set the learning start date.
4. The tracker calculates the schedule using the estimated duration of each module.

You can then track learning-item statuses, manage the schedule, add notes, and review your learning history.

**Important:** The prompt and schema are used with the AI assistant outside the tracker. Plan generation is not an embedded tracker feature. The tracker imports the resulting JSON and manages your progress and schedule separately from the original plan.

## Features

- **Multiple learning plans** — import and manage independent learning plans.
- **Today workspace** — open today's lessons across all plans, continue learning, and see plans that need a start date or are paused.
- **Progress tracking** — track the status of individual learning activities.
- **Automatic scheduling** — calculate lesson dates based on module durations and a selected start date.
- **Schedule management** — reschedule a lesson and automatically shift subsequent lessons.
- **Learning pauses** — pause a plan and recalculate its schedule when learning resumes.
- **Seven-day agenda** — browse dates and filter scheduled lessons by plan.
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

## Desktop workspace

The application opens on **Today**. Use the sidebar to switch to Schedule, History, or a specific plan. Lesson views return to the screen you opened them from, including its schedule filters and scroll position. Browser Back and Forward work within the application.

In a plan, expand **Plan settings** to change its start date, module durations, or learning pauses. Export backup, Restore backup, and Delete plan are grouped there. A backup includes every plan. Restore is also available on the empty Today screen.

Lesson notes support text, web links, and Obsidian links. Unsaved note input stays available while navigating within the current session, including when you change lesson status. Save the note before reloading or closing the page.

The layout targets desktop screens from 1024px wide. Keyboard controls include explicit plan reordering buttons, and the layout adapts to desktop zoom.

## Browser checks

The regression suite uses synthetic data in isolated Chromium contexts. It covers navigation, lesson statuses and notes, scheduling, backup restoration, desktop layout, and offline loading.

With Python Playwright and its Chromium browser installed, run the suite from the repository directory.

```powershell
python -m pip install playwright
python -m playwright install chromium
python tests/test_ui.py
```

Test screenshots are written to `_my_task/redesign/`, which is excluded from Git. These test tools are development dependencies. The application still runs without a build step.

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

## Learning Plan Format

The tracker supports learning plan formats 1.0 and 1.1. The published JSON Schema describes version 1.1.

A version 1.1 plan contains:

- A plan title and practical learning goal.
- An ordered list of modules.
- One or more learning items in each module.
- An estimated duration for each module in calendar days.

The source plan contains learning content only. Progress statuses, actual dates, schedule adjustments, notes, and history are stored separately by the tracker.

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
