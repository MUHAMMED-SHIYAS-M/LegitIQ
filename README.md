<div align="center">

# ⚖️ LegitIQ

### AI-Powered Legal Document Analysis Platform

Analyze contracts, NDAs, employment agreements, lease agreements, and legal documents in seconds using AI powered by the **Groq API**.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Groq](https://img.shields.io/badge/Groq-LLM-black)
![License](https://img.shields.io/badge/License-MIT-green)

AI-powered legal analysis with clause extraction, risk assessment, compliance checks, executive summaries, and interactive legal Q&A.

</div>

---

# 📖 Overview

**LegitIQ** is an AI-powered legal document analysis platform that helps lawyers, businesses, students, and legal professionals understand contracts faster.

Simply upload a legal document and LegitIQ will:

- 📄 Extract important information
- ⚠️ Detect risky clauses
- 📑 Identify legal obligations
- 📊 Perform compliance checks
- 📝 Generate executive summaries
- 💬 Answer legal questions using AI

> **Disclaimer:** LegitIQ provides AI-assisted document analysis only. It does **not** provide legal advice. Always consult a qualified attorney before making legal decisions.

---

# ✨ Features

- 📄 Upload PDF, DOCX, and TXT documents
- 🤖 AI-powered legal analysis using Groq LLM
- 📑 Automatic clause extraction
- ⚠️ Contract risk assessment
- 📊 Compliance checking
- 📝 Executive summaries
- 📅 Deadline & important date detection
- 👥 Named entity recognition
- 💬 Interactive AI legal assistant
- 📚 Citation-based responses
- 📈 Confidence scores
- 📥 Download analysis reports

---

# 📑 Supported Documents

- Employment Agreements
- Non-Disclosure Agreements (NDA)
- Rental Agreements
- Service Contracts
- Partnership Agreements
- Court Filings
- Business Contracts
- Company Policies

---

# 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| React | Frontend |
| TypeScript | Type Safety |
| Vite | Build Tool |
| Tailwind CSS | Styling |
| Groq API | AI Legal Analysis |
| PDF.js | PDF Text Extraction |
| DOCX Parser | Word Document Parsing |

---

# 📸 Screenshots

## 🏠 Home Page

![Home](screenshots/home.png)

---

## 📤 Upload Document

![Upload](screenshots/upload.png)

---

## 📊 Analysis Dashboard

![Dashboard](screenshots/dashboard.png)

---

## 📄 Generated Report

![Report](screenshots/report.png)

---

# 🚀 Getting Started

## Clone the Repository

```bash
git clone https://github.com/MUHAMMED-SHIYAS-M/LegitIQ.git
```

## Navigate to the Project

```bash
cd LegitIQ
```

## Install Dependencies

```bash
npm install
```

## Start Development Server

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:5173
```

---

# 🔑 Environment Variables

Create a `.env` file in the project root.

```env
VITE_GROQ_API_KEY=YOUR_GROQ_API_KEY
```

Or copy the example file.

```bash
cp .env.example .env
```

Then replace the placeholder value with your own Groq API key.

---

# 📂 Project Structure

```text
src/
│
├── components/
│   ├── Hero.tsx
│   ├── Features.tsx
│   ├── Workflow.tsx
│   ├── Demo.tsx
│   ├── FAQ.tsx
│   ├── Footer.tsx
│   ├── ChatTab.tsx
│   ├── AnalysisDashboard.tsx
│   └── ...
│
├── lib/
│   ├── extractText.ts
│   ├── legalAnalyzer.ts
│   └── reportGenerator.ts
│
├── hooks/
├── types/
├── utils/
├── App.tsx
└── main.tsx
```

---

# ⚙️ How It Works

1. Upload a legal document.
2. Extract text from the document.
3. Process the content using the Groq API.
4. Detect legal clauses.
5. Assess contract risks.
6. Perform compliance checks.
7. Generate executive summaries.
8. Ask follow-up legal questions using the AI assistant.

---

# 💡 Example Questions

- When does the agreement expire?
- Who are the contracting parties?
- Is there an arbitration clause?
- What are the payment terms?
- Are there any unusual obligations?
- Which clauses have the highest risk?
- What governing law applies?
- Does the contract automatically renew?

---

# 🎯 Future Improvements

- User Authentication
- Saved Document Library
- Multi-user Workspace
- OCR for Scanned PDFs
- Contract Version Comparison
- AI Contract Drafting
- Clause Rewriting Suggestions
- Legal Precedent Search
- Multi-language Support
- PDF & DOCX Report Export
- Retrieval-Augmented Generation (RAG)

---

# 🤝 Contributing

Contributions are welcome!

1. Fork this repository.
2. Create a new feature branch.

```bash
git checkout -b feature/my-feature
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push to your branch.

```bash
git push origin feature/my-feature
```

5. Open a Pull Request.

---

# 👨‍💻 Author

## Muhammed Shiyas M

Passionate Full-Stack Developer focused on building AI-powered web applications and modern software solutions.

- 🐙 GitHub: https://github.com/MUHAMMED-SHIYAS-M


---

# 📄 License

This project is licensed under the MIT License.

---

# ⚠️ Disclaimer

LegitIQ is intended for educational and productivity purposes only. The AI-generated analysis should not be considered legal advice. Always consult a qualified legal professional before making legal decisions.

---

<div align="center">

## ⭐ If you found this project useful, consider giving it a star!

Built with ❤️ by **Muhammed Shiyas M**

**React • TypeScript • Vite • Tailwind CSS • Groq API**

</div>