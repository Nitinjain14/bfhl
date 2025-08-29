# BFHL API Project

## Project Overview

This is a **test project for Bajaj Finserv**.  
The objective is to build a REST API that accepts an array and returns:

1. Status (`is_success`)
2. User ID (`user_id`)
3. Email ID
4. College Roll Number
5. Array of even numbers
6. Array of odd numbers
7. Array of alphabets (converted to uppercase)
8. Array of special characters
9. Sum of numbers (as string)
10. Concatenation of all alphabetical characters in reverse order with alternating caps

The API is hosted via **Node.js / Express** backend and has a minimal **React frontend** for testing.

---

## Tech Stack

- **Backend:** Node.js, Express, CORS, Body-Parser  
- **Frontend:** React, TypeScript, Axios  
- **Hosting:** Can be deployed on Vercel / Railway / Render  

---

## Project Structure
bfhl/
├── backend/
│ ├── server.js
│ ├── routes/
│ │ └── bfhl.js
│ ├── controllers/
│ │ └── bfhlController.js
│ ├── utils/
│ │ └── processData.js
│ └── config/
│ └── userConfig.js
├── frontend/
│ ├── src/
│ │ ├── App.tsx
│ │ ├── index.tsx
│ │ └── api.ts
└── README.md


---

## How to Run

Open terminal and navigate to backend:

```bash
cd bfhl/backend
npm install
node server.js

cd bfhl/frontend

npm install
npm start
