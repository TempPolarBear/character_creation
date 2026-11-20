# Elation 1.0 — Дорожня карта

## Призначення документа

Цей документ описує план розвитку **Elation 1.0** — першої повноцінної версії проєкту.

Elation почався як невеликий Character Creator на JavaScript, але поступово розвивається у фундамент майбутньої фентезійної RPG.

Основний принцип розробки:

- не переписувати проєкт без необхідності;
- не змінювати архітектуру без причини;
- зберігати вже працюючий функціонал;
- розділяти технічні зміни та нові ігрові функції;
- виконувати великі зміни невеликими незалежними етапами;
- перевіряти проєкт після кожного важливого кроку.

---

# 1. Поточний стан проєкту

Наразі Elation має базовий Character Creator.

Основні сутності:

- Character
- Weapon
- Armor
- Pet

Поточна структура використовує:

- JavaScript;
- ES Modules;
- DOM API;
- Bootstrap;
- Vite;
- LocalStorage;
- класи;
- ООП;
- композицію;
- генератори;
- окремі utility-модулі;
- окремі data-масиви.

Character використовує композицію та містить:

Character
├── Weapon
├── Armor
└── Pet

---

# 2. Технічна основа

## Аудит проєкту

- аналіз поточної архітектури;
- перевірка структури файлів;
- перевірка залежностей між модулями;
- пошук дубльованої логіки;
- перевірка існуючого функціоналу;
- визначення потенційних проблем перед масштабуванням.

## Архітектура

- збереження поточної архітектури;
- поступове масштабування;
- розділення data / classes / utils / UI;
- підготовка структури до майбутньої RPG;
- підготовка до подальшого використання TypeScript;
- підготовка до подальшого використання React;
- підготовка backend-частини.

## Entry Point

- перевірка поточного entry point;
- поступовий перехід до `main.js`;
- усунення дублювання між entry point;
- підключення тільки одного основного entry point;
- перевірка одноразового запуску обробників.

## DOM та Events

- оптимізація DOM-операцій;
- перевірка Event Listeners;
- уникнення дублювання обробників;
- централізація UI-логіки там, де це необхідно.

## LocalStorage

- збереження персонажа;
- завантаження персонажа;
- серіалізація даних;
- десеріалізація даних;
- перевірка структури збережених даних;
- сумісність із майбутнім розширенням Character.

## Валідація

- валідація імені;
- валідація вибору Race;
- валідація Class;
- валідація Appearance;
- валідація Weapon;
- валідація Armor;
- валідація Pet;
- перевірка некоректних даних;
- захист від пошкоджених даних LocalStorage.

## Безпека

- перевірка `innerHTML`;
- безпечний рендеринг користувацьких даних;
- захист від XSS;
- перевірка LocalStorage-даних;
- підготовка безпечної роботи з backend API;
- API-ключі не зберігаються у frontend.

---

# 3. Character Creator

## Основний процес створення

Race
→ Class
→ Appearance
→ Weapon
→ Armor
→ Pet
→ Final Character

## Character

- ім'я;
- Race;
- Class;
- Appearance;
- Weapon;
- Armor;
- Pet;
- Stats;
- Buffs;
- Debuffs;
- Resistances;
- Weaknesses;
- Traits.

---

# 4. Race System

## Основні раси

- Human
- Elf
- Dwarf
- Orc
- Ogre

## Властивості рас

- базові бонуси;
- базові дебафи;
- характеристики;
- расові здібності;
- расові Traits;
- Resistances;
- Weaknesses;
- візуальні особливості;
- вплив на майбутній Story Mode;
- вплив на NPC Relations;
- вплив на Economy.

## Расові взаємовідносини

- відносини між расами;
- базове ставлення;
- шкала відносин від -100 до +100;
- Hostile;
- Unfriendly;
- Neutral;
- Friendly;
- Allied.

## Вплив відносин

- ставлення NPC;
- доступ до торговців;
- ціни;
- доступність товарів;
- можливість відмови у торгівлі;
- майбутня Reputation System.

---

# 5. Class System

## Основні класи

- Warrior
- Mage
- Archer
- Assassin

## Властивості класів

- базові бонуси;
- базові дебафи;
- Class Traits;
- Class Abilities;
- вплив на Stats;
- вплив на Weapon;
- вплив на Armor;
- вплив на майбутню систему розвитку.

## Race + Class

- незалежний вибір Race та Class;
- відсутність жорстких обмежень;
- Race/Class Synergy;
- додаткові Buffs;
- додаткові Debuffs;
- унікальні комбінації.

---

# 6. Appearance System

## Основні параметри

- Gender;
- Body;
- Face;
- Hair;
- Racial Features;
- Clothing;
- Pants;
- Shoes.

## Візуальні особливості рас

- форма вух;
- роги;
- шкіра;
- очі;
- інші расові характеристики.

## Character Preview

- постійний Preview персонажа;
- оновлення Preview після зміни параметрів;
- Race впливає на зовнішність;
- Class впливає на візуальне оформлення;
- Pet відображається разом із персонажем.

---

# 7. Weapon System

## Weapon

- тип зброї;
- характеристики;
- матеріал;
- рідкість;
- Enchantments;
- Buffs;
- Debuffs;
- випадкова генерація.

## Materials

- Iron;
- Mithril;
- Infernium;
- Froststeel;
- Darksteel.

## Вплив матеріалів

- Attack;
- Defense;
- Magic;
- Speed;
- Resistances;
- Weaknesses;
- Elemental Effects.

---

# 8. Armor System

## Armor

- тип броні;
- характеристики;
- матеріал;
- рідкість;
- Enchantments;
- Buffs;
- Debuffs;
- випадкова генерація.

## Вплив Armor

- Defense;
- Speed;
- Resistances;
- Weaknesses;
- додаткові Traits.

---

# 9. Pet System

## Pet

- тип Pet;
- зовнішність;
- властивості;
- рідкість;
- Buffs;
- Debuffs;
- візуальна інтеграція з Character.

## Майбутній розвиток

- рівень Pet;
- Stats;
- Abilities;
- Mood;
- Relationship;
- розвиток Pet;
- участь Pet у боях.

---

# 10. Character Stats

## Основні характеристики

- Attack;
- Defense;
- Magic;
- Gold;
- Speed.

## Додаткові системи

- Resistances;
- Weaknesses;
- Traits;
- Elemental Effects.

## Формування фінальних характеристик

Race
→ Class
→ Weapon
→ Armor
→ Pet
→ Buffs/Debuffs
→ Final Stats

---

# 11. Buff / Debuff System

## Buffs

- Attack;
- Defense;
- Magic;
- Speed;
- Gold;
- Resistances;
- Elemental Bonuses.

## Debuffs

- зменшення Attack;
- зменшення Defense;
- зменшення Magic;
- зменшення Speed;
- Weaknesses;
- негативні Traits.

## Джерела Buff/Debuff

- Race;
- Class;
- Weapon;
- Armor;
- Pet;
- Materials;
- Enchantments;
- Race/Class Synergy;
- D20.

---

# 12. Random Generation

## Random Stats

- випадкова генерація характеристик;
- різні діапазони значень;
- залежність від Race;
- залежність від Class;
- залежність від Equipment.

## Random Items

- випадкова Weapon;
- випадкова Armor;
- випадковий Pet;
- випадковий Material;
- випадкова Rarity;
- випадкові Enchantments;
- випадкові Buffs;
- випадкові Debuffs.

## Rarity

- Common;
- Rare;
- Epic;
- Legendary;
- Mythic.

---

# 13. D20 System

## Final Roll

- один фінальний кидок після створення персонажа;
- результат від 1 до 20;
- без повторного кидка.

## Результати

- 1–10 — без додаткового ефекту;
- 11–14 — Minor Bonus;
- 15–19 — Major Bonus;
- 20 — Critical Success.

## Вплив D20

- зміна Stats;
- додатковий Buff;
- зменшення Debuff;
- збільшення Gold;
- зміна Rarity;
- додатковий Effect;
- особливий результат при Critical Success.

## Майбутнє використання

- події світу;
- діалоги;
- перевірки здібностей;
- бої;
- випадкові події;
- Story Mode.

---

# 14. Final Character Screen

## Character Profile

- ім'я;
- Race;
- Class;
- повний Character Preview;
- Pet Preview;
- Final Stats;
- Buffs;
- Debuffs;
- Resistances;
- Weaknesses.

## Item Cards

- Weapon Card;
- Armor Card;
- Pet Card.

## Final Result

- фінальна характеристика персонажа;
- результат D20;
- фінальні Buffs/Debuffs;
- фінальне Equipment;
- можливість зберегти персонажа.

---

# 15. Save System

## Character Storage

- Save Character;
- Load Character;
- Character List;
- Character Details;
- Delete Character.

## Character Data

- Character;
- Race;
- Class;
- Appearance;
- Weapon;
- Armor;
- Pet;
- Stats;
- Buffs;
- Debuffs;
- D20 Result.

## Майбутня система акаунтів

- авторизація;
- синхронізація персонажів;
- збереження персонажів у базі даних.

---

# 16. Authentication

## Способи входу

- Telegram;
- Google;
- Email + Password.

## Майбутні способи

- Apple;
- Facebook.

## Account System

- Registration;
- Login;
- Logout;
- User Profile;
- Character Storage;
- Cloud Save.

## Email Policy

- блокування визначених небажаних email-провайдерів;
- перевірка домену на backend;
- можливість розширення списку провайдерів.

---

# 17. Localization

## Languages

- English;
- Ukrainian.

## Localization System

- Language Switcher;
- UI translations;
- Game Data translations;
- Race translations;
- Class translations;
- Weapon translations;
- Armor translations;
- Pet translations;
- Error messages;
- сохранення вибраної мови.

---

# 18. Themes

## Light Theme

- fantasy parchment style;
- світла тема;
- золоті та коричневі елементи;
- fantasy-book style.

## Dark Theme

- темний fantasy style;
- сині та фіолетові відтінки;
- magic glow;
- night fantasy style.

## Theme System

- Theme Switcher;
- збереження вибраної теми;
- адаптація всіх основних UI-компонентів.

---

# 19. UI / UX

## Welcome Screen

- Elation Logo;
- Start;
- Continue;
- Saved Characters;
- Settings.

## Character Creation

- Race;
- Class;
- Appearance;
- Weapon;
- Armor;
- Pet;
- Finish.

## Navigation

- Previous;
- Next;
- Randomize;
- Finish.

## Character Preview

- постійний Preview;
- зміна Preview без перезавантаження сторінки;
- відображення Pet.

## Responsive Design

- Desktop;
- Tablet;
- Mobile.

---

# 20. Visual System

## Assets

- Characters;
- Races;
- Weapons;
- Armor;
- Pets;
- Backgrounds;
- Icons;
- UI Elements.

## Visual Effects

- Animations;
- Transitions;
- Hover Effects;
- Magic Effects;
- Rarity Effects;
- D20 Animation.

## Audio

- UI Sounds;
- Character Creation Sounds;
- D20 Roll Sound;
- Success Sounds;
- Error Sounds;
- Audio Controls.

## Asset Management

- оптимізація зображень;
- оптимізація аудіо;
- перевірка ліцензій;
- структура assets;
- Lazy Loading де необхідно.

---

# 21. Developer Tools

## Error Logging

- JavaScript Errors;
- Runtime Errors;
- API Errors;
- критичні помилки;
- контекст помилки.

## Telegram Notifications

- автоматичне повідомлення про критичну помилку;
- текст помилки;
- тип помилки;
- сторінка;
- час;
- browser information;
- stack trace.

## AI Error Analysis

- передача помилки на backend;
- аналіз помилки AI;
- визначення можливої причини;
- визначення проблемного місця;
- рекомендації щодо виправлення;
- повідомлення результату в Telegram.

## AI Security

- OpenAI API тільки через backend;
- API keys не зберігаються у frontend;
- контроль API-запитів;
- обмеження доступу.

---

# 22. AI Assistant

## Elation AI Guide

- окремий AI-модуль;
- допомога користувачу;
- пояснення Race;
- пояснення Class;
- пояснення Weapon;
- пояснення Armor;
- пояснення Pet;
- пояснення Stats;
- пояснення Buffs/Debuffs;
- рекомендації щодо Character Build.

## Character Context

- Race;
- Class;
- Appearance;
- Weapon;
- Armor;
- Pet;
- Stats;
- Buffs;
- Debuffs.

## Майбутній розвиток

- AI NPC;
- AI Dialogues;
- AI Story;
- AI Quest System;
- AI World Interaction.

---

# 23. Testing

## Unit Tests

- Classes;
- Utils;
- Generators;
- Stats;
- Buffs;
- Debuffs;
- Rarity;
- D20;
- Random Generation.

## Integration Tests

- Character Creation;
- Race + Class;
- Equipment;
- Save/Load;
- Final Character;
- Localization;
- Theme.

## Manual QA

- Desktop;
- Tablet;
- Mobile;
- різні браузери;
- різні розміри екрана.

---

# 24. Optimization

## JavaScript

- оптимізація логіки;
- зменшення дублювання;
- оптимізація генераторів;
- оптимізація обробників.

## DOM

- мінімізація DOM-операцій;
- оптимізація рендерингу;
- уникнення зайвих перерендерів.

## Assets

- оптимізація зображень;
- оптимізація аудіо;
- Lazy Loading;
- кешування.

## Build

- Vite;
- Production Build;
- Bundle Optimization;
- перевірка Bundle Size.

## Performance

- Loading Speed;
- Runtime Performance;
- Memory Usage;
- Responsive Performance.

---

# 25. Documentation

## README

- README English;
- README Ukrainian.

## Project Documentation

- Project Structure;
- Architecture;
- OOP;
- Character System;
- Race System;
- Class System;
- Equipment;
- D20 System;
- Save System;
- Localization;
- Development Notes.

## Roadmap

- Elation 1.0;
- Elation 1.5;
- Elation 2.0;
- Elation 3.0;
- Elation 4.0;
- Elation 5.0;
- Elation 6.0.

---

# 26. Release

## Final Check

- Character Creation;
- Race;
- Class;
- Appearance;
- Weapon;
- Armor;
- Pet;
- Stats;
- Buffs;
- Debuffs;
- D20;
- Final Character;
- Save/Load;
- Localization;
- Themes;
- Responsive Design.

## Technical Check

- Tests;
- Security;
- Performance;
- Assets;
- Build;
- Browser Compatibility.

## Release

- Production Build;
- Final Bug Fixes;
- Documentation;
- Elation 1.0 Release.

---

# Elation 1.0 Result

Character Creator
→ Race
→ Class
→ Appearance
→ Weapon
→ Armor
→ Pet
→ Stats
→ Buffs/Debuffs
→ D20
→ Final Character
→ Save Character

Elation 1.0 = повноцінний Character Creator та технічний фундамент майбутньої Fantasy RPG.