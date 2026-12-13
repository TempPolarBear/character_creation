# Character Creator

> A fantasy RPG character creation web application built with React, TypeScript, and Vite.

<<<<<<< HEAD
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

=======
## Project Background

Character Creator originally started as a small JavaScript learning project. At one point, I considered expanding it into a more advanced fantasy RPG game.

As the idea grew, the project evolved into something bigger: Elation, a separate fantasy RPG project that will be developed in its own repository.

Character Creator remains an independent application. Its current functionality and purpose are preserved, while Elation will have its own architecture, development process, and direction.

## About the Project

Character Creator is a personal frontend project originally developed as a JavaScript learning assignment.

What started as a small character creation exercise gradually evolved into an independent application focused on building a structured character creation experience and applying modern frontend technologies.

The application allows users to create fantasy RPG characters by customizing their character information, choosing equipment, selecting a pet, and saving completed characters in the browser.

The project represents my learning journey and practical experience with frontend development.

---

## Project Journey

Character Creator has gone through several development stages, gradually evolving from a basic JavaScript exercise into a React and TypeScript application.

### Initial Version — JavaScript

The first version was created as a learning assignment while studying JavaScript.

It helped me practice:
- JavaScript fundamentals.
- DOM manipulation.
- Event handling.
- Classes and object-oriented programming.
- Local storage.

![Initial Character Creator](docs/img/character-creator-beta.png)

### Version 0.1 — First Independent Iteration

The next iteration introduced a more structured application and an improved user interface.

This stage marked the transition from a simple learning exercise to an independent personal project.

![Character Creator v0.1](docs/img/character-creator-v0.1-details.png)

![Character Creator v0.1 Details](docs/img/character-creator-v0.1.png)

### React and TypeScript Migration

As my frontend skills developed, I decided to move the application to a modern React and TypeScript architecture.

The migration introduced:
- React components.
- TypeScript types and domain models.
- A more structured project architecture.
- Component-based character creation steps.
- Improved separation of application logic.

---

## Features

### Character Creation

Create a character through a multi-step creation process:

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
>>>>>>> 169b04d (docs: update project documentation)
- React 19
- TypeScript
- Vite

### UI
<<<<<<< HEAD

- HTML5
- CSS3
- Bootstrap 5
- Bootstrap Icons

### Development Tools

=======
- HTML5
- CSS3
- Bootstrap 5
- Bootstrap Icons

### Development Tools
>>>>>>> 169b04d (docs: update project documentation)
- Node.js
- npm
- Git
- GitHub

---

<<<<<<< HEAD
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

=======
## Project Architecture

The application uses React as its UI layer and TypeScript for domain models, data structures, and application logic.

The main architectural areas are:

- **Components** — React UI components and character creation steps.
- **Classes** — domain models representing characters and their equipment.
- **Data** — predefined game-related data.
- **Types** — shared TypeScript domain types.
- **Utils** — character creation, generation, avatar, and storage utilities.

The application entry point is `src/main.tsx`, which renders the React application through `App.tsx`.

Character persistence is handled separately through storage utilities.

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

>>>>>>> 169b04d (docs: update project documentation)
Navigate to the project directory:

```bash
cd character_creation
```

Install dependencies:

```bash
npm install
```

### Development Server

<<<<<<< HEAD
Start the local development server:

=======
>>>>>>> 169b04d (docs: update project documentation)
```bash
npm run dev
```

<<<<<<< HEAD
Vite will provide a local URL where you can open the application in your browser.

### Production Build

Build the application:

=======
### Production Build

>>>>>>> 169b04d (docs: update project documentation)
```bash
npm run build
```

### Type Checking

<<<<<<< HEAD
Run TypeScript checks:

=======
>>>>>>> 169b04d (docs: update project documentation)
```bash
npm run typecheck
```

### Preview Production Build

```bash
npm run preview
```

---

<<<<<<< HEAD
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
=======
## Development Approach

This project was developed incrementally.

My approach was to understand new technologies, apply them to an existing application, and improve the project without unnecessarily rewriting working functionality.

The original project started with Vanilla JavaScript and gradually evolved toward a React and TypeScript architecture.

The main learning objectives included:
>>>>>>> 169b04d (docs: update project documentation)

- Improving React and TypeScript skills.
- Understanding component architecture.
- Organizing application logic.
- Working with domain models and data structures.
- Improving code quality and maintainability.
- Learning modern frontend development practices.

<<<<<<< HEAD
AI-assisted development tools, including Codex, are used as supporting tools during development. Understanding the code and technical decisions remains an important part of the process.
=======
AI-assisted development tools, including Codex, were used as supporting tools during development. Understanding the code and technical decisions remained an important part of the process.
>>>>>>> 169b04d (docs: update project documentation)

---

## Project Status

<<<<<<< HEAD
Character Creator is a standalone project focused on creating and managing fantasy RPG characters.

The core functionality is complete. The project is maintained as a finished portfolio project and is no longer part of the ongoing Elation game development.
=======
Character Creator is a standalone portfolio project focused on creating and managing fantasy RPG characters.

The core functionality is complete. The application demonstrates my practical experience with React, TypeScript, component-based architecture, and browser storage.
>>>>>>> 169b04d (docs: update project documentation)

---

## Live Demo

[Character Creator — Live Application](https://character-creator-app.netlify.app)

---

## Author

Developed by [TempPolarBear](https://github.com/TempPolarBear).

<<<<<<< HEAD
This project is part of my journey toward becoming a Full Stack Developer.
=======
This project is part of my journey toward becoming a Full Stack Developer.
>>>>>>> 169b04d (docs: update project documentation)
