# Institution Onboarding Automation UI

A production-quality React application for onboarding institutions, featuring a multi-step wizard, validation, media uploads, and mock API integration.

## Features

- **Multi-Step Wizard**: 4-step process (Business Details, Facilities, Media, Verification).
- **Validation**: Schema-based validation using Zod and React Hook Form.
- **State Management**: Persisted global state using Zustand.
- **Mock APIs**: Simulated backend for validation (Pincode, GST) and file uploads.
- **UI Components**: Reusable `Input`, `Button`, `Stepper`, `FileUploader`, `Modal`, `Card`.
- **Dark Mode**: System-aware dark mode support.
- **Responsive**: Fully responsive design for mobile and desktop.

## Project Structure

```
src/
├── components/         # Reusable UI components
│   ├── Layout/         # App shell and layout
│   └── ui/             # Primitive components (Button, Input, etc.)
├── features/           # Feature-specific logic
│   └── onboarding/     # Onboarding wizard (Steps 1-4)
├── hooks/              # Custom React hooks
├── services/           # Mock API services
├── store/              # Zustand global store
├── styles/             # Global styles and variables
└── utils/              # Helper functions (cn, etc.)
```

## Tech Stack

- **React 18+** (Vite)
- **Zustand** (State Management)
- **React Hook Form + Zod** (Validation)
- **Lucide React** (Icons)
- **CSS Modules** (Styling)

## How to Run

1. `npm install`
2. `npm run dev`

## Architecture Decisions

- **Zustand for State**: chosen for simplicity and built-in persistence to handle "Draft Save" requirement implicitly via `persist` middleware.
- **Compound Feature Pattern**: The `onboarding` feature contains all its specific sub-components (`Step1`, `Step2`...) to keep the globally shared `components/` clean.
- **CSS Modules**: Used to ensure component-scoped styling while maintaining vanilla CSS flexibility as requested.
