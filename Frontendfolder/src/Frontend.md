# DevLens AI

**DevLens AI** is a web-based automated code review platform powered by AI. It provides an interactive landing page, a slide-over authentication panel, and a dedicated Code Review Studio where developers can inspect code for bugs, security vulnerabilities, and refactoring opportunities.

---

## Features

- **Automated Bug Detection & Code Review**: Paste or write code in the Code Review Studio to receive AI-generated feedback rendered with full Markdown and syntax highlighting.
- **Multi-Language Support**: Supports JavaScript, TypeScript, Python, Java, and C++.
- **Interactive Landing Page**: Showcases live interactive diff previews, AI suggestion cards (Accept/Ignore/Undo), GitHub/GitLab PR review mockups, and a newsletter signup form.
- **Slide-Over Authentication**: Clean drawer-based Login / Sign Up flow with password visibility toggling and Google sign-in support.
- **One-Click Copy**: Copy the generated AI review report directly to your clipboard from the report drawer.

---

## Tech Stack

- **Frontend**: React (Functional Components & Hooks)
- **HTTP Client**: `axios`
- **Markdown & Syntax Highlighting**: `react-markdown`, `rehype-highlight`, `highlight.js` (`github-dark` theme)
- **Styling**: Custom CSS (`LandingPage.css`, `IdeWorkspace.css`, `AuthPage.css`)

---

## Project Structure

```text
src/
├── components/
│   ├── LandingPage.jsx      # Marketing page, interactive diff & PR demos
│   ├── LandingPage.css
│   ├── CodeReviewPage.jsx   # Code editor studio & AI review report drawer
│   ├── IdeWorkspace.css
│   ├── AuthSidebar.jsx      # Slide-over Login / Sign Up drawer
│   └── AuthPage.css
└── App.jsx                  # Root component managing navigation & auth state
```

---

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn
- A running backend server exposing the AI review endpoint

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-org/devlens-ai.git
   cd devlens-ai
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

   Ensure the required packages are installed:
   ```bash
   npm install axios react-markdown rehype-highlight highlight.js
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

---

## Backend API Integration

The `CodeReviewPage` component sends code review requests to:

```http
POST http://localhost:3000/ai/get-review
Content-Type: application/json
```

### Request Body

```json
{
  "code": "function add(a, b) { return a + b; }",
  "language": "JavaScript"
}
```

### Expected Response

The frontend flexibly handles either a plain Markdown string or a JSON object containing a `review`, `result`, or `message` field:

```json
{
  "review": "### Code Review\n- Looks good! Consider adding type checks or JavaScript annotations."
}
```

> **Note:** Update `API_URL` in `CodeReviewPage.jsx` (or move it to an environment variable such as `VITE_API_URL`) before deploying to production.

---

## License

© 2026 DevLens AI. All rights reserved.







# Component Documentation

This document details the core React components in the **DevLens AI** frontend application, including their props, local state, and behaviors.

---

## 1. `LandingPage`

**File:** `LandingPage.jsx`  
**Stylesheet:** `LandingPage.css`

The main entry page introducing DevLens AI, featuring interactive UI previews and navigation triggers.

### Props

| Prop | Type | Required | Description |
| :--- | :--- | :---: | :--- |
| `onOpenAuth` | `() => void` | Yes | Opens the `AuthPage` drawer (triggered by *Get Started* and *Start Free Trial* buttons). |
| `onOpenIde` | `() => void` | Yes | Navigates to the `IdeWorkspace` studio (triggered by *Watch Demo*). |

### Local State

- `suggestionStatus` (`'pending' | 'accepted' | 'ignored'`): Controls the interactive AI Suggestion card in the hero section.
- `prStatus` (`'pending' | 'accepted' | 'ignored'`): Controls the interactive PR bot comment inside the GitHub/GitLab integrations preview.
- `email` (`string`): Controlled input for the footer newsletter form.
- `subscribed` (`boolean`): Displays a confirmation message upon newsletter submission.

### Sections Included
1. **Navigation Header**: Brand logo (scrolls to top), anchor links (`#features`, `#integrations`, `#footer`), and CTA button.
2. **Hero Section**: Headline, CTAs, split code diff window, and interactive AI Suggestion card.
3. **Features Grid**: Automated Bug Detection, Security Scanning, and Refactoring Suggestions.
4. **Partner Logo Strips & Integrations**: Interactive PR review mockup with Accept/Ignore actions.
5. **Footer**: Product/Resource/Company links, social icons, and newsletter form.

---

## 2. `IdeWorkspace`

**File:** `IdeWorkspace.jsx`  
**Stylesheet:** `IdeWorkspace.css`

The interactive Code Review Studio where users input code, select a programming language, trigger AI reviews, and read formatted reports.

### Props

| Prop | Type | Required | Description |
| :--- | :--- | :---: | :--- |
| `user` | `{ name?: string, email: string } \| null` | No | Displays the authenticated user's email chip in the navbar when provided. |
| `onBackToHome` | `() => void` | No | Renders a `← Back` button in the navbar to return to the landing page. |

### Local State

- `code` (`string`): Source code entered into the editor textarea.
- `language` (`string`): Selected language (`JavaScript`, `TypeScript`, `Python`, `Java`, `C++`). Defaults to `'JavaScript'`.
- `review` (`string`): Markdown review returned from the backend API.
- `error` (`string`): Validation or network error message displayed in the report drawer.
- `isDrawerOpen` (`boolean`): Controls visibility of the right-side Code Review Report drawer.
- `isScanning` (`boolean`): Tracks loading state during the `POST` request to `http://localhost:3000/ai/get-review`.
- `copied` (`boolean`): Temporary state (2 seconds) for clipboard copy feedback.

### Key Behaviors
- Dynamically renders line numbers and displays live line/character counts in the editor footer.
- Renders AI responses using `react-markdown` with `rehype-highlight` and `highlight.js` (`github-dark.css`).
- Prevents empty submissions with an inline validation message inside the drawer.

---

## 3. `AuthSidebar`

**File:** `AuthPage.jsx`  
**Stylesheet:** `AuthPage.css`

A right-side slide-over authentication drawer supporting both Login and Sign Up modes.

### Props

| Prop | Type | Required | Description |
| :--- | :--- | :---: | :--- |
| `isOpen` | `boolean` | Yes | Toggles the `open` class on the backdrop overlay and slide-over drawer. |
| `onClose` | `() => void` | Yes | Closes the drawer when clicking the overlay or the `✕` button. |
| `onAuthSuccess` | `(user: { name: string, email: string }) => void` | Yes | Callback invoked on form submission or Google sign-in with the user payload. |

### Local State

- `mode` (`'login' | 'signup'`): Toggles between the login and registration views.
- `fullName` (`string`): Captured only in `signup` mode.
- `email` (`string`): User email input.
- `password` (`string`): User password input.
- `rememberMe` (`boolean`): Checkbox state shown in `login` mode.
- `showPassword` (`boolean`): Toggles password input visibility between `password` and `text`.

### Notes
- Currently uses client-side mock authentication (calling `onAuthSuccess` directly without a backend call). Replace `handleSubmit` and `handleGoogleLogin` with real API/OAuth calls before production deployment.