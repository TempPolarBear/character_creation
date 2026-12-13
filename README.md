# Character Creator

> A fantasy RPG character creation web application built with React, TypeScript, and Vite.

## About the Project

Character Creator is a personal frontend project originally developed as a JavaScript learning assignment.

What started as a small character creation exercise gradually evolved into an independent project focused on building a structured character creation experience and applying modern frontend technologies.

The application allows users to create fantasy RPG characters by customizing their character information, choosing equipment, selecting a pet, and saving completed characters in the browser.

The project is developed incrementally as part of my frontend development learning journey.

---

## Features

### Character Creation

Create a character through a multi-step creation process.

The current creation flow includes:

1. Character — enter character information.
2. Weapon — select a weapon.
3. Armor — select armor.
4. Pet — choose a companion.

### Character Management

- Create new characters.
- View a list of created characters.
- Open detailed character information.
- Delete characters from the collection.
- Save characters in browser storage.

### Character Data

The application uses separate domain classes and TypeScript types to organize character data.

Current domain models include:

- Character
- Weapon
- Armor
- Pet

### Validation

- Validate character creation steps.
- Display validation messages.
- Prevent character creation when required information is missing.
- Handle character saving errors.

### Browser Storage

Created characters are stored using `localStorage`, allowing the application to preserve character data between browser sessions.

---

## Tech Stack

### Core Technologies

- React 19
- TypeScript
- Vite

### UI

- HTML5
- CSS3
- Bootstrap 5
- Bootstrap Icons

### Development Tools

- Node.js
- npm
- Git
- GitHub

---

## Project Structure

```text
character_creation/
│
├── docs/
│   └── img/
│
├── src/
│   ├── components/
│   │   ├── creator/
│   │   │   ├── CharacterStep.tsx
│   │   │   ├── WeaponStep.tsx
│   │   │   ├── ArmorStep.tsx
│   │   │   └── PetStep.tsx
│   │   │
│   │   ├── CharacterCard.tsx
│   │   ├── CharacterList.tsx
│   │   ├── CharacterDetailsModal.tsx
│   │   └── ValidationModal.tsx
│   │
│   ├── ts/
│   │   ├── classes/
│   │   │   ├── character.ts
│   │   │   ├── weapon.ts
│   │   │   ├── armor.ts
│   │   │   └── pet.ts
│   │   │
│   │   ├── data/
│   │   │   ├── buffs.ts
│   │   │   ├── enchantments.ts
│   │   │   └── rarities.ts
│   │   │
│   │   ├── types/
│   │   │   └── domain.ts
│   │   │
│   │   └── utils/
│   │       ├── avatar.ts
│   │       ├── createCharacter.ts
│   │       ├── generators.ts
│   │       └── storage.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   ├── style.css
│   └── vite-env.d.ts
│
├── index.html
├── package.json
├── tsconfig.json
├── AGENTS.md
├── README.md
└── README_UA.md
```

---

## Getting Started

### Requirements

Make sure you have installed:

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/TempPolarBear/character_creation.git
```

Navigate to the project directory:

```bash
cd character_creation
```

Install dependencies:

```bash
npm install
```

### Development Server

Start the local development server:

```bash
npm run dev
```

Vite will provide a local URL where you can open the application in your browser.

### Production Build

Build the application:

```bash
npm run build
```

### Type Checking

Run TypeScript checks:

```bash
npm run typecheck
```

### Preview Production Build

```bash
npm run preview
```

---

## Architecture

The application uses React as its UI layer and TypeScript for domain models, data structures, and application logic.

The main architectural responsibilities are separated into several areas:

- **Components** — React UI components and character creation steps.
- **Classes** — domain models representing characters and their equipment.
- **Data** — predefined game-related data.
- **Types** — shared TypeScript domain types.
- **Utils** — character creation, generation, avatar, and storage utilities.

The application entry point is `src/main.tsx`, which renders the React application through `App.tsx`.

Character persistence is handled separately through storage utilities.

---

## Development Approach

This project is developed incrementally.

My approach is to understand new technologies, apply them to an existing application, and improve the project without unnecessarily rewriting working functionality.

The original project started with Vanilla JavaScript and gradually evolved toward a React and TypeScript architecture.

The focus is on:

- Improving React and TypeScript skills.
- Understanding component architecture.
- Organizing application logic.
- Working with domain models and data structures.
- Improving code quality and maintainability.
- Learning modern frontend development practices.

AI-assisted development tools, including Codex, are used as supporting tools during development. Understanding the code and technical decisions remains an important part of the process.

---

## Project Status

Character Creator is an ongoing personal project.

The current implementation focuses on the character creation workflow, character data, equipment selection, pets, character details, validation, and browser persistence.

The application is being improved gradually as I continue learning React and TypeScript.

---

## Live Demo

[Character Creator — Live Application](https://character-creator-app.netlify.app)

---

## Author

Developed by [TempPolarBear](https://github.com/TempPolarBear).

This project is part of my journey toward becoming a Full Stack Developer.
