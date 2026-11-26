# AI Code Reviewer Backend

A lightweight Node.js and Express backend service powered by Google's Gemini API (`@google/generative-ai`). It acts as an automated **Senior Code Reviewer**, analyzing submitted code snippets for quality, performance, security, scalability, and best practices.

---

## Features

- **Automated Code Reviews:** Evaluates code using a structured Senior Code Reviewer system instruction.
- **Actionable Feedback:** Identifies bugs, security risks (e.g., SQL injection, XSS, CSRF), and performance bottlenecks while providing refactored code examples.
- **RESTful API:** Simple Express-based endpoint ready to integrate with any frontend client.
- **CORS Enabled:** Configured with `cors` middleware for cross-origin requests.

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **AI SDK:** `@google/generative-ai`
- **Middleware:** `cors`, `express.json()`

---

## Project Structure

```text
├── app.js                     # Express app setup, middleware, and route mounting
├── server.js                  # Server entry point (starts the HTTP listener)
├── routes/
│   └── ai.routes.js           # Defines AI-related API routes
├── controller/
│   └── ai.controller.js       # Handles incoming requests and validation
└── services/
    └── ai.service.js          # Configures Gemini model and system instructions
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- A Google Gemini API key from [Google AI Studio](https://aistudio.google.com/)

---

## Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd <your-project-directory>
   ```

2. **Install dependencies:**
   ```bash
   npm install express cors @google/generative-ai dotenv
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root directory and add your Gemini API key:
   ```env
   GOOGLE_GEMINI_KEY=your_google_gemini_api_key_here
   PORT=3000
   ```

4. **Start the server:**
   ```bash
   node server.js
   ```
   *(Make sure your entry file loads `dotenv` and starts listening on `app`.)*

---

## Quick Usage

Send a `POST` request to `/ai/get-review` with a JSON body containing the `code` field:

```bash
curl -X POST http://localhost:3000/ai/get-review \
  -H "Content-Type: application/json" \
  -d '{"code": "function add(a, b) { return a + b }"}'
```

For full request/response details and status codes, see [API_DOCS.md](./API_DOCS.md).

---

## Notes & Suggested Improvements

- **Error Handling:** Consider wrapping the `aiService(code)` call in `controller/ai.controller.js` inside a `try/catch` block to gracefully handle API or network failures.
- **Model Name:** Verify that the configured model string (`gemini-3.5-flash-lite` in `services/ai.service.js`) matches an active model supported by your `@google/generative-ai` SDK version.
- **Validation Message:** There is a minor typo in `controller/ai.controller.js` (`"promtp is required"`), which you may want to update to `"Code is required"`.