# 🙌 High-Five (Wins Journal)

<p align="center">
  <img src="https://img.shields.io/github/license/NickTheDevOpsGuy/React" alt="License" />
  <img src="https://img.shields.io/github/contributors/NickTheDevOpsGuy/React" alt="Contributors" />
  <img src="https://img.shields.io/github/last-commit/NickTheDevOpsGuy/React" alt="Last Commit" />
  <img src="https://img.shields.io/github/stars/NickTheDevOpsGuy/React?style=social" alt="GitHub Stars" />
</p>

A simple **Wins Journal** built with **React (Vite)**, **TypeScript**, and **Tailwind CSS v4**.  
Track your small victories, filter by time, undo mistakes, and celebrate with confetti. 🎉

---

## 🖼️ Live Preview

> A quick look at **High-Five** in action.

<p align="center">
  <img src="./public/app.gif" alt="High-Five App Demo" />
</p>

> ✨ _Capture wins. Reflect with style. Celebrate progress — one high-five at a time._

---

## 🚀 Features

- ✅ Log wins with a quick input
- 📅 Filter by **Today**, **This Week**, or **Older**
- ⏪ Undo accidental deletes via a toast (5s window)
- 🎉 Confetti celebration when you add your first win of the day
- 💾 Wins persist across sessions (saved in `localStorage`)
- ✨ Smooth animations (slide-in, auto-animate, hover effects)
- ⌨️ Keyboard shortcuts:
  - `Enter` → add a win
  - `Escape` → clear the input
- 🎨 Styled with **Tailwind v4** for a clean, responsive UI
- 🔒 Built with **React + TypeScript** for type safety
- ⚡ Fast dev experience powered by **Vite**

---

## 🛠 Tech Stack

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)

---

## 📦 Getting Started

1. 📥 Clone repo

```bash
git clone https://github.com/your-username/React.git
```

2. 📂 Enter folder

```bash
cd App/HighFive
```

3. 📦 Install dependencies

```bash
npm install
```

4. 🚀 Start dev server

```bash
npm run dev
```

5.  👉 In your browser, visit [http://localhost:5173](http://localhost:5173)

---

## 📂 Project Structure

<details>
<summary>📁 Click to expand project file structure</summary>

```plaintext
.
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── public
│   ├── app.gif
│   └── assets
│       └── highfive.svg
├── README.md
├── src
│   ├── app
│   │   ├── components
│   │   │   ├── FilterBar.tsx
│   │   │   ├── WinForm.tsx
│   │   │   ├── WinItem.tsx
│   │   │   └── WinList.tsx
│   │   ├── HighFiveApp.tsx
│   │   ├── hooks
│   │   │   └── useWins.ts
│   │   ├── lib
│   │   │   ├── confetti.ts
│   │   │   ├── copy.ts
│   │   │   └── date.ts
│   │   ├── main.tsx
│   │   ├── styles
│   │   │   └── global.css
│   │   └── types
│   │       └── types.ts
│   └── tests
│       └── App.text.jsx
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

</details>

---

## 🧑‍💻 Usage

- Add a win → hit Enter or click **Add Win** 🙌
- Filter your victories by **Today**, **This Week**, or **Older** 📅
- Delete a win (oops?) → undo it within 5s via the toast ⏪
- All your wins persist across sessions thanks to `localStorage` 💾
- Celebrate your first win of the day with 🎉 confetti!
- Use keyboard shortcuts for speed:
  - `Enter` → add a win
  - `Escape` → clear the input

---

🏗 Built For Learning

This project is a small practice app to learn how to combine:

- React + TypeScript for type-safe UI development
- Tailwind v4 styling with Vite plugin
- State management with React hooks
- Small **UX touches** (undo, confetti, animations) that make an app feel polished

---

## 🙋‍♂️ About the Author

Built with 💻 by [Nicholas Clark](https://www.linkedin.com/in/nickdoesdevops)

Follow the journey: #NickDoesDevOps

🧠 #NickDoesDevOps | 🚀 #LearningInPublic | 🔧 #WorldDomination

## 📄 License

MIT
