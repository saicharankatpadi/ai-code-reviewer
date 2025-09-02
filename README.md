<div style="text-align: center;">
<img src="assets/4f312037-77f7-4836-9600-b92b63e0c731.png" alt="AI-Powered Code Reviewer Image">
</div>

<h1> AI-Powered Code Reviewer</h1>

An innovative full-stack application built on the MERN stack that leverages the power of artificial intelligence to analyze, review, and suggest improvements for code. This project is a perfect showcase for integrating modern AI APIs into a real-world application, enhancing developer efficiency and code quality.

## ✨ Key Features

* **Intelligent Code Analysis**: Submit code snippets and receive detailed, AI-generated feedback.

* **Bug & Vulnerability Detection**: The AI model identifies potential bugs, logical errors, and common security vulnerabilities.

* **Code Smell & Best Practices**: Get suggestions for refactoring code to improve readability, maintainability, and adherence to best practices.

* **Real-time Feedback**: Get instant analysis and suggestions directly in the browser.

* **Clean & Intuitive UI**: A responsive and modern user interface built with React.js.

## 🚀 Tech Stack

**Frontend**

* **React.js**: A powerful JavaScript library for building user interfaces.

**Backend**

* **Node.js & Express.js**: A robust and flexible backend environment for building the API.

**Artificial Intelligence**

* **Google's Gemini API**: We use the `gemini-2.0-flash` model to provide powerful, grounded, and accurate code analysis and suggestions.

## ⚙️ Installation & Setup

Follow these steps to get the project up and running on your local machine.

### 1. Clone the Repository

```

git clone [https://github.com/katpadisaicharan/ai-code-reviewer.git](https://www.google.com/search?q=https://github.com/k   atpadisaicharan/ai-code-reviewer.git)
cd ai-code-reviewer

```

### 2. Backend Setup

Navigate to the `backend` directory, install dependencies, and create a `.env` file.

```

cd backend
npm install

```

Create a `.env` file in the `backend` directory with the following content:

```

PORT=30000
GEMINI\_API\_KEY=your\_gemini\_api\_key

```

Replace `your_gemini_api_key` with your API key from Google AI Studio.

Start the backend server:

```

npx nodemon

```

### 3. Frontend Setup

In a new terminal, navigate to the `frontend` directory, install dependencies, and start the development server.

```

cd ../frontend
npm create vite@latest
npm install
npm run dev

```

The application will be accessible at `http://localhost:5173`.

## 🧠 How It Works

1.  **Code Submission**: The user submits code through the frontend UI.

2.  **API Call**: The frontend sends the code to the backend via an API endpoint.

3.  **AI Analysis**: The backend constructs a prompt for the Gemini API, including the user's code and instructions for the review.

4.  **Response Generation**: The Gemini model analyzes the code and generates a detailed review with suggestions.

5.  **Feedback Display**: The backend sends the AI-generated review back to the frontend, which is then rendered for the user.

