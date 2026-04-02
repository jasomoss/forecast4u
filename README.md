# Forecast4U

A proof-of-value prototype built for Builder.io's Sales Engineer technical challenge. Forecast4U demonstrates how the Builder.io platform — using the IBM Carbon design system — can deliver a polished, production-ready weather application for the fictional customer **Forecast4U**.

## Live Demo

🌐 **[forecast4u.vercel.app](https://forecast4u.vercel.app)** *(URL updated after deployment)*

## What's Inside

```
forecast4u/
├── src/                        # Main React + Vite application
│   ├── builder/                # Builder.io component index (design system registration)
│   ├── components/             # IBM Carbon-based UI components
│   │   ├── ForecastCard        # Single 3-hour weather slot
│   │   ├── DayForecast         # Accordion grouping slots by day
│   │   └── ZipSearch           # ZIP code search with React Router navigation
│   ├── hooks/                  # useWeather — data fetching hook
│   ├── pages/                  # Home (Builder.io integrated) + WeatherPage (/weather/:zip)
│   ├── services/               # weather.js — Open-Meteo + US Census geocoding
│   └── test/                   # Vitest unit tests (34 tests, 100% passing)
└── storybook/                  # IBM Carbon component library + custom WeatherSummaryBadge
    └── src/stories/
        ├── Button.stories.jsx
        ├── Tag.stories.jsx
        ├── Tile.stories.jsx
        ├── Accordion.stories.jsx
        └── WeatherSummaryBadge.stories.jsx   (custom component — feature branch)
```

## Architecture Decisions

### APIs — No Keys Required
- **Forecast data:** Open-Meteo (https://open-meteo.com/) — free, no API key, returns 3-hour interval data natively
- **Geocoding:** US Census Geocoding API — converts ZIP codes to lat/long, free, no key required

### Design System
IBM Carbon (@carbon/react) is used throughout — Tile, Accordion, Tag, Search, Button, InlineLoading, InlineNotification, Breadcrumb. All components are registered in the Builder.io design system index (src/builder/registerComponents.js), making them available to the Builder.io visual editor and AI agent.

### Builder.io Integration
- Components registered via Builder.registerComponent() with typed inputs
- Home page wraps BuilderComponent for visual editing
- Builder.io AI agent configured to auto-generate Vitest unit tests on every update

### Testing
Vitest + Testing Library — 34 unit tests covering:
- weather.js service (geocoding, forecast parsing, icon/description mapping)
- useWeather hook (loading, success, error, invalid ZIP states)
- ForecastCard component (all displayed fields)
- ZipSearch component (navigation, validation, pre-fill)

---

## Local Setup

### Prerequisites
- Node.js 18+
- npm 9+

### 1. Clone and install

```bash
git clone https://github.com/YOUR_USERNAME/forecast4u.git
cd forecast4u
npm install
```

### 2. Environment variables

```bash
cp .env.example .env
```

Add your Builder.io Public API Key to .env:

```
VITE_BUILDER_API_KEY=your_builder_public_api_key_here
```

### 3. Run the app

```bash
npm run dev
```

Open http://localhost:5173 — try /weather/10001 or /weather/90210

### 4. Run tests

```bash
npm test
```

---

## Storybook

```bash
cd storybook
npm install
npm run storybook
```

Open http://localhost:6006

Stories: Button, Tag, Tile, Accordion (all Carbon), plus the custom WeatherSummaryBadge component.

Feature branch with custom component:

```bash
git checkout feature/weather-summary-badge
```

---

## Deployment (Vercel)

```bash
npm install -g vercel
vercel --prod
```

Set VITE_BUILDER_API_KEY in your Vercel project environment variables.

---

## Links
- Builder.io Project: https://builder.io/app/projects/YOUR_PROJECT_ID
- Live App: https://forecast4u.vercel.app
