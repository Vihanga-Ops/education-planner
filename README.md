# 📚 Education Planner

A dynamic and visually polished **Education Planner** web application built with **ReactJS**. Users can add subjects, allocate weekly study hours, and manage their personal study schedule — all with data that persists across sessions using the browser's **localStorage**.

---

## 📬 Submission Links

| | Link |
|---|---|
| 🌐 **Hosted Link** | [Click here](https://profound-cajeta-613e9b.netlify.app/) ← _Replace with your Netlify URL_ |
| 🐙 **GitHub Repository** | [Click here](https://github.com/Vihanga-Ops/education-planner.git) ← _Replace with your GitHub URL_ |

---

## 📸 Preview

> A dark-themed study planner where subjects are displayed as color-coded cards, each with a live progress bar, adjustable hours, and real-time summary stats.

| Section | Description |
|---|---|
| **Header** | App title with decorative background blobs |
| **Add Subject Form** | Input field for subject name + inline hours stepper |
| **Summary Bar** | Live stats — total subjects, total hours, average, top subject |
| **Subject Cards** | Color-coded cards with progress bar, +/− controls, and delete |

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| **ReactJS** | UI component library |
| **useState Hook** | Manages subjects list, form inputs, and hour adjustments in real time |
| **useEffect Hook** | Syncs state to localStorage on every change |
| **localStorage** | Persists subject data across browser sessions |
| **CSS3** | Custom properties, Flexbox, animations, gradient effects |
| **Google Fonts** | `Outfit` (body) + `DM Serif Display` (heading) |

---

## 📂 Project Structure

```
education-planner/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AddSubject/
│   │   │   ├── AddSubject.jsx     # Form to add subject name and initial hours
│   │   │   └── AddSubject.css
│   │   ├── SubjectCard/
│   │   │   ├── SubjectCard.jsx    # Card with +/− buttons, progress bar, delete
│   │   │   └── SubjectCard.css
│   │   └── Summary/
│   │       ├── Summary.jsx        # Stats bar — count, total hrs, avg, top subject
│   │       └── Summary.css
│   ├── App.js                     # Root — state, localStorage, handlers, layout
│   ├── App.css                    # Design system — CSS vars, blobs, animations
│   └── index.js                   # React entry point
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v14 or above
- npm (comes with Node.js)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/education-planner.git
   cd education-planner
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Build for Production

```bash
npm run build
```

Outputs an optimized production build to the `build/` folder.

---

## ☁️ Deployment (Netlify)

1. Push your project to GitHub
2. Go to [netlify.com](https://netlify.com) → **Add new site → Import from Git**
3. Select your repository
4. Set **build command** to `npm run build` and **publish directory** to `build`
5. Click **Deploy site**

Or via CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod
```

---

## 🧩 Components Breakdown

### `App.js`
The root component. Owns all application state and business logic:
- Initialises `subjects` from `localStorage` via `useState` lazy initializer
- Uses `useEffect` to write subjects back to `localStorage` on every change
- Passes handler functions (`onAdd`, `onIncrement`, `onDecrement`, `onDelete`) down as props

### `AddSubject`
A controlled form component with:
- Text input for the subject name (with validation — cannot be empty)
- An inline hours stepper (+ / − buttons) to set the initial hours before adding
- Calls `onAdd(name, hours)` prop on form submit and resets the form

### `SubjectCard`
Displays one subject entry. Receives the subject object and handlers as props:
- **Color-coded left accent bar** — 8 rotating colors cycling by card index
- **Progress bar** — shows this subject's share of total weekly hours
- **Hours display** — large number with `hrs / week` label
- **+ / − stepper** — calls `onIncrement` / `onDecrement` via props; minus is disabled at 0
- **Delete button** — calls `onDelete` to remove the subject from state

### `Summary`
A stats bar rendered only when at least one subject exists. Displays:
- Total number of subjects
- Total weekly hours across all subjects
- Average hours per subject
- The subject with the most hours allocated

---

## 💾 localStorage Integration

Data is stored under the key `edu_planner_subjects` as a JSON string.

```js
// Reading on load (lazy useState initializer)
const [subjects, setSubjects] = useState(() => {
  const saved = localStorage.getItem('edu_planner_subjects');
  return saved ? JSON.parse(saved) : [];
});

// Writing on every change (useEffect)
useEffect(() => {
  localStorage.setItem('edu_planner_subjects', JSON.stringify(subjects));
}, [subjects]);
```

This means your study schedule is **automatically saved** and will be fully restored the next time you open the app — no backend or database required.

---

## 🎨 Design Tokens

| Token | Value | Used For |
|---|---|---|
| `--bg` | `#0d0f1a` | Page background |
| `--surface` | `#151829` | Card / panel background |
| `--surface-2` | `#1c2038` | Input / button background |
| `--accent` | `#6c63ff` | Primary purple — CTA button, focus ring |
| `--accent-2` | `#ff6584` | Pink — delete hover, error text |
| `--accent-3` | `#43e97b` | Green — top subject label |
| `--text-primary` | `#f0f2ff` | Headings and main text |
| `--text-secondary` | `#8b91b5` | Supporting text |
| `--text-muted` | `#555d85` | Labels, placeholders |

Card accent colors cycle through: `#6c63ff`, `#ff6584`, `#43e97b`, `#f7971e`, `#4facfe`, `#f953c6`, `#30cfd0`, `#a18cd1`

---

## 📝 Assignment Notes

- Built with **ReactJS only** — no external UI libraries (no Bootstrap, Tailwind, MUI)
- **No React Router** — single-page app with one view
- All icons and decorative elements are pure CSS or Unicode — no icon library needed
- **Fully responsive** with media queries for mobile screens (`max-width: 520px`, `max-width: 480px`)
- Data persistence via **localStorage** — no backend required
- `useState` and `useEffect` are the only React hooks used, as per the assignment requirements

---

## 👨‍💻 Author

> Add your name, student ID, and submission date here.

---

## 📄 License

This project was created for educational purposes as part of a frontend development assignment.