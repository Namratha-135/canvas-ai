# ✦ Canvas AI – AI Creative Studio

Canvas AI is an AI-powered creative workspace built using Next.js, React, TypeScript, and Tailwind CSS.

It provides a simple interface where users can enter creative prompts, interact with an AI assistant, and preview images.

## 🚀 Features

- Responsive and modern user interface
- AI Agent Response
- Image generation interface
- Demo Mode with sample image preview
- Image download functionality
- Image regeneration
- Chat history management
- Local storage persistence
- Clear chat history
- Empty prompt validation

## 🛠️ Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- fal.ai Client

## 📁 Project Structure

```text
canvas-ai/
├── src/
│   └── app/
│       ├── page.tsx
│       ├── layout.tsx
│       └── globals.css
├── public/
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/Namratha-135/canvas-ai.git
```

2. Navigate to the project:

```bash
cd canvas-ai
```

3. Install dependencies:

```bash
npm install
```

4. Configure your environment variables in `.env.local`:

```env
FAL_KEY=your_fal_api_key
```

Never upload your API key to GitHub.

5. Start the development server:

```bash
npm run dev
```

6. Open:

```text
http://localhost:3000
```

## 🧪 Available Commands

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## 🎨 Project Objective

The objective of Canvas AI is to create an accessible and user-friendly AI creative studio that helps users transform their ideas into visual content.

## 👩‍💻 Developed As

Internship Project – AI Creative Studio

## Version 1 – Current Implementation

- Responsive AI creative studio interface.
- Prompt input for creative image ideas.
- AI agent API integration using fal.ai.
- Demo Mode with sample image preview.
- Image download functionality.
- Image regeneration.
- Chat history saved using localStorage.
- Delete individual prompts and clear chat history.
- Input validation and error handling.
- Image and Video mode selection (Video coming soon).

**Note:** Live image generation is integrated with fal.ai, but currently requires an account balance. Demo Mode allows users to test the interface without credits.

## Version 2 – Planned Improvements

1. **Reliable live AI image generation:** Enable users to generate original images directly from their prompts.
2. **Video generation:** Allow users to create short videos from text prompts.
3. **User authentication:** Provide secure individual user accounts.
4. **Cloud-based chat history:** Allow users to access their creations across devices.
5. **Advanced generation controls:** Add options for image style, dimensions, and quality.

## Live Demo

Live Application: https://canvas-ai-1mft.vercel.app/

Login is required to access the application.
Demo credentials will be shared separately for evaluation.
