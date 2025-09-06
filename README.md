# Investors & Commitments UI

React + TypeScript front‑end for browsing investors and drilling into their asset class commitments. Built with Create React App, Material UI, and React Router.

## Features

* Investors dashboard table
* Commitments page per investor
* Utility formatters centralised in `src/utils/formatters.ts`
* Separated styling: `landingPage.css` (shared/base) & `commitmentsPage.css` (page specific)

## Tech Stack

* React 18 (CRA)
* TypeScript
* Material UI (MUI) components
* React Router v6
* Plain CSS modules (global stylesheets) for layout & typography

## Prerequisites

Install the following before running the project:

* Node.js >= 18 (LTS recommended)
* npm >= 9 (bundled with recent Node versions)
* Git (to clone / manage source)


## Project Structure (key parts)

```
src/
	App.tsx                # Routes ( / and /commitments )
	components/
		landingPage.tsx      # Investors dashboard
		CommitmentsPage.tsx  # Commitments drilldown
	utils/
		formatters.ts        # date + number formatting helpers
	styles/
		landingPage.css      # shared investor styles
		commitmentsPage.css  # commitments-only styles
```

## Running Locally (Ensure node app is running initially)

Install dependencies:

```
npm install
```

Start dev server

```
npm start
```

## Navigation Flow

1. Open dashboard (`/`) – investors fetched once on mount.
2. Click a total commitment cell → navigate to `/commitments` with state `{ investorId, investorName }`.
3. Commitments page loads summary categories (first fetch) then table data for current category (second fetch). Selecting a summary box re-fetches table data only.