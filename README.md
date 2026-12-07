# AI Code Reviewer

An AI-powered code review application that helps developers analyze their code and receive feedback using Google's Gemini AI model. It provides suggestions related to code quality, performance, readability, potential bugs, and security considerations.

## Features

- **Code Editor:** Write or paste code directly into the editor.
- **Syntax Highlighting:** Improved code readability using PrismJS.
- **AI-Powered Code Review:** Get AI-generated feedback using Gemini 2.5 Flash.
- **Code Quality Analysis:** Receive suggestions for improving code structure and readability.
- **Bug and Logic Analysis:** Get feedback about potential bugs and logical errors.
- **Security Considerations:** Receive suggestions about possible security risks.
- **Markdown Output:** View formatted code review results.
- **Loading and Error Handling:** Displays loading status and error messages during API requests.

## Tech Stack

**Frontend**
- React.js
- Vite
- Axios
- PrismJS
- React Simple Code Editor
- React Markdown
- Rehype Highlight

**Backend**
- Node.js
- Express.js
- Google Gemini API
- Google GenAI SDK
- CORS
- dotenv

## Project Structure

```text
AI-Code-Reviewer/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── ai.controller.js
│   │   ├── routes/
│   │   │   └── ai.routes.js
│   │   ├── services/
│   │   │   └── ai.service.js
│   │   └── app.js
│   │
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   └── package.json
│
└── README.md
```

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/PoojaK15/AI-Code-Reviewer.git
cd AI-Code-Reviewer
```

### 2. Setup the Backend

Navigate to the backend folder:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add your Gemini API key:

```env
GOOGLE_GEMINI_KEY=your_gemini_api_key
```

Start the backend server:

```bash
node server.js
```

The backend will run at:

```text
http://localhost:3000
```

### 3. Setup the Frontend

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## API Endpoint

### Generate Code Review

**Endpoint:**

```http
POST /ai/get-review
```

**Base URL:**

```text
http://localhost:3000
```

**Request Body:**

```json
{
  "code": "function sum() { return 1 + 1; }"
}
```

**Successful Response:**

```json
{
  "review": "AI-generated code review..."
}
```

**Error Response:**

The API returns an error message if the code is missing or the review cannot be generated.

## How It Works

1. The user writes or pastes code into the code editor.
2. The user clicks the **Review** button.
3. The frontend sends the code to the backend through an Axios POST request.
4. The Express backend validates the submitted code.
5. The AI service sends the code to Google's Gemini model for analysis.
6. Gemini generates review feedback based on the configured review instructions.
7. The backend sends the response to the frontend.
8. The frontend displays the review in formatted Markdown.

## Environment Variables

| Variable | Description |
|---|---|
| `GOOGLE_GEMINI_KEY` | API key required to access the Gemini API |

**Important:** Never upload your `.env` file or API keys to GitHub. Keep sensitive credentials private.

## Future Improvements

- Support for multiple programming languages.
- Code complexity analysis.
- More detailed security analysis.
- Automated code optimization and refactoring suggestions.
- Option to download or save code review reports.
- Responsive design improvements.

## Note

AI-generated code reviews are suggestions, not guaranteed findings. Always verify the feedback and test your code before applying changes.

## Author

**Pooja Karakoti**

GitHub: [PoojaK15](https://github.com/PoojaK15)
