# DayTracker

DayTracker is a 24-hour day planner. Add tasks to a daily schedule, group time by productivity category, and compare up to three different day scenarios.

## What You Can Do

- Create up to three scenarios and switch between them.
- Remove scenarios, while keeping at least one scenario.
- Add tasks with a name, optional description, category, time range, and color.
- Remove tasks from the active scenario.
- See how much time is productive, neutral, non-productive, or untracked.
- Find non-productive tasks longer than 1 hour and 30 minutes.
- View each scenario on a 24-hour timeline and compare scenarios.

## How the App Works

The app keeps the scenario list in `src/App.tsx`. Each scenario contains its own tasks. The active scenario is shown in the task form and productivity panel. The timeline displays all scenarios.

```mermaid
flowchart TD
    App[App: owns scenarios and active selection]
    Manager[Scenario tabs: select, add, remove]
    Tasks[Task panel: add and remove tasks]
    Insights[Productivity panel: totals and alerts]
    Timeline[Timeline: compare all scenarios]
    Analyzer[Productivity analysis]
    Storage[Storage service placeholder]

    App --> Manager
    App --> Tasks
    App --> Insights
    App --> Timeline
    Tasks --> App
    Manager --> App
    Insights --> Analyzer
    Timeline --> Analyzer
    App --> Storage

```
## Adding a Task

- Choose a scenario.
- Enter a task name and choose its category and times.
- Optionally add a description and color.
- Select Add Task to Day.
- The task appears in the schedule, insights, and timeline.
`Task names must be unique within a scenario. Tasks cannot overlap, and the end time must be later than the start time on the same day.`

## Scenario Data

- Each scenario has a name and a list of tasks. Each task has a name, category, start and end times, and a color. Its description is optional.

## Productivity Calculations

The app shows time totals for these categories:

- Productive: tasks marked Productive.
- Neutral: tasks marked Neutral.
- Non-Productive: tasks marked Non Productive.
- Untracked: time in the 24-hour day that has no scheduled task.
`A non-productive task is listed as an optimization opportunity when it is longer than 90 minutes. Untracked periods are also shown as gaps on the timeline.`

## Run the App

You need Node.js and npm installed.
```
npm install
npm run dev
```

## Data and Saving

- Scenario data currently exists only in the running app. The storage service is a placeholder and does not save data to a file or browser storage. Reloading the page resets the app to its initial scenario.

## Project Structure

```
src/
├── components/
│   ├── bottomPanel/
│   ├── common/
│   ├── leftPanel/
│   ├── rightPanel/
│   └── scenarios/
├── constants/
├── services/
├── styles/
├── utils/
├── App.tsx
├── main.tsx
├── types.ts
└── vite-env.d.ts
```