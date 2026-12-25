# AfterBuy

**Track what you are owed, by when, with the proof to chase it.**

AfterBuy is a full-stack web app for online shoppers in India to keep purchases, invoices, return deadlines, warranty dates, and refund claims in one place — with reminders and ready-to-edit complaint drafts when refunds run late.

> **Status:** Early development. The backend/frontend skeleton, MongoDB connection, and health check are in place. Core features below are being built incrementally.

## Planned Features

- Account registration, login, and logout (`httpOnly` JWT cookie auth)
- Purchase tracking with return deadlines and warranty expiry dates
- Private PDF invoice and proof storage (MongoDB GridFS)
- Return and refund claim state machine with timeline history and partial refund support
- Overdue and upcoming deadline email reminders with deduplication
- Editable complaint draft generator (copy or download as `.txt`)
- Dashboard showing pending money, recovered money, overdue claims, and upcoming deadlines

## Tech Stack

- **Frontend:** React (Vite), plain CSS
- **Backend:** Node.js (ES modules), Express 5
- **Database:** MongoDB (Mongoose)

## Project Structure

```text
AfterBuy/
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── config/
│       │   ├── env.js      # Loads environment variables
│       │   └── db.js       # MongoDB connection and status helper
│       ├── app.js          # Express app, routes, and error handling
│       └── server.js       # Connects DB and starts the HTTP server
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js      # Proxies /api to backend in dev
    └── src/
        ├── main.jsx
        ├── App.jsx
        └── styles.css
```

## Local Setup

### Prerequisites
- Node.js 18+ (tested on Node 24)
- A MongoDB connection string (MongoDB Atlas free tier works)

### 1. Clone the repository
```bash
git clone https://github.com/Kushvendra-Rathore/AfterBuy.git
cd AfterBuy
```

### 2. Configure and start the backend
```bash
cd backend
npm install
cp .env.example .env
```
Open `backend/.env` and set your `MONGO_URI`. Then start the server:
```bash
npm run dev
```
The API runs at `http://localhost:5000`. Verify with `GET http://localhost:5000/api/health`.

### 3. Start the frontend
In a new terminal:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`. Vite proxies `/api` requests to the backend on port `5000`.

## Current Limitations

- Features are still under active development.
- Currency is INR and calendar date logic will use `Asia/Kolkata`.
- The app records what the user enters and cannot verify bank refunds or contact sellers automatically.
