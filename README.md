# 🧱 Dev Stack

**Build your ideal development stack.** Dev Stack is a React + TypeScript web app where you can browse popular technologies, compare their category, difficulty and rating, and add your favourites to a personal stack.



---

## 📖 About the Project

Choosing a tech stack usually means opening many tabs. Dev Stack puts frontend, backend, database, language, styling and DevOps technologies in one place. Each card shows what the tool is for, how hard it is to learn, and how it is rated. You can add technologies to "Your Stack", remove them, or clear everything and start again.

## 🛠️ Technologies Used

| Technology | Purpose |
| --- | --- |
| React 19 | Building the UI with components |
| TypeScript | Type safety for props, state and data |
| Vite | Fast dev server and build tool |
| Tailwind CSS v4 | Utility-first styling |
| react-toastify | Toast notifications |
| lucide-react | Icons (mobile menu) |

## ✨ Key Features

1. **Dynamic technology cards:** the data is loaded with `fetch()` from `public/technologies.json` (not hardcoded). Cards show the icon, badge, description, category, difficulty and rating, and a loading spinner appears while the data loads.
2. **Your Stack sidebar:** add technologies to your stack, remove a single one with ✕, or clear everything with **Remove All**. Duplicates are blocked, and the button on an added card becomes disabled and reads `✓ Added to Stack`.
3. **Single-source gradient theme and toasts:** the orange → pink → violet gradient is defined once in `src/index.css` and reused for the brand name, hero heading and primary buttons. `react-toastify` gives feedback for every add, duplicate, remove and clear action.

## ❓ React Q&A

### i. What is JSX, and why is it used in React?
JSX (JavaScript XML) is a syntax extension that lets us write HTML-like markup directly inside JavaScript or TypeScript files. React uses it because it makes UI components much easier to read, write, and visualize alongside the logic that controls them.

### ii. What is the difference between props and state?
- **Props** (properties) are read-only inputs passed from a parent component down to a child component, similar to function arguments.
- **State** is internal data managed inside a component that can change over time (for example, when a user clicks a button) and causes the component to re-render when updated.

### iii. What does the `useState` hook do, and where did you use it in this project?
`useState` lets functional components store and update data across renders. In this project, it is used in `App.tsx` to store the loaded `technologies` list, the user's `selectedStack` array, the `loading` status, and any `error` message (as well as the active link and mobile menu toggle in `Navbar.tsx`).

### iv. What does the `useEffect` hook do, and why did you need it to load the JSON data?
`useEffect` runs side effects—such as fetching external data—after a component renders. We needed it with an empty dependency array (`[]`) in `App.tsx` so `fetch('/technologies.json')` runs once when the page first loads, instead of re-fetching endlessly on every render.

### v. Why does every item in a `.map()` list need a unique `key` prop?
React uses the unique `key` prop (such as `key={tech.id}`) to track which specific list item was added, updated, or removed. Without unique keys, React cannot efficiently match elements between renders and may cause UI glitches or unnecessary re-renders.

### vi. What is conditional rendering? Show one place you used it.
Conditional rendering means displaying different UI elements depending on a condition or state value. For example, in `YourStack.tsx`, we check `count === 0` to render the *"Your stack is empty."* placeholder box when no technologies are selected, and render the selected technology list with the **Remove All** button once items are added.

### vii. How do you pass data from a parent component to a child component, and how does a child send something back to the parent?
- **Parent to child:** The parent passes data down via **props** (for example, `App.tsx` passes `tech`, `isAdded`, and `onAdd` as props to `TechnologyCard`).
- **Child to parent:** The parent passes a callback function down as a prop, and the child calls that function with the relevant data (for example, `TechnologyCard` calls `onAdd(tech)` when **Add to Stack** is clicked, updating `selectedStack` in `App.tsx`).
