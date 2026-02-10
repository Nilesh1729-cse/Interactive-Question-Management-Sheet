# Interactive Question Management Sheet

This project is a single-page React application that allows users to manage a hierarchical set of questions organized by Topics and Sub-topics.

The project is inspired by and references the Codolio platform (https://codolio.com/), specifically its sheet-based question organization system.

---

## Features

- Add and delete Topics
- Add Sub-topics under Topics
- Add and delete Questions under Sub-topics
- Drag and Drop reordering of Topics
- Clean and intuitive single-page UI
- Fully client-side (no backend required)

---

## Tech Stack

- React (Vite)
- JavaScript
- CSS
- @hello-pangea/dnd (for drag and drop)

---

## Dataset Usage

A sample dataset structure was provided as part of the assignment (Codolio Sheet API response).
For simplicity and clarity, a reduced and structured version of the dataset was used to populate the initial state of the application, focusing on:
- Topic
- Sub-topic
- Question hierarchy

This ensures alignment with the functional requirements while keeping the UI clean and manageable.

---

## How to Run the Project

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
3. Start the development server:
   ```bash
   npm run dev

4. Open the browser at the URL shown in the terminal (usually http://localhost:5173)

Reference

Codolio: https://codolio.com/

## Live Demo
[https://interactive-question-management-she-ten.vercel.app](https://interactive-question-management-she-ten.vercel.app/)

---
