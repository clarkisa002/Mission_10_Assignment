# Bowling League Roster

A full-stack web application that displays bowler information from the Bowling League database. Built with React and ASP.NET, it lists bowlers on the **Marlins** and **Sharks** teams, including their name, address, city, state, zip, and phone number.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Backend:** ASP.NET Core API, Dapper, Microsoft.Data.Sqlite
- **Database:** SQLite (BowlingLeague.sqlite)

## Prerequisites

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) (v18+)

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd Mission_10_Assignment
```

### 2. Database setup

The project includes `BowlingLeague.sqlite` in the backend directory. If you need to use a different database file, update the connection string in `backend/Mission_10_Assignment/Mission_10_Assignment/appsettings.json`:

```json
"ConnectionStrings": {
  "BowlingLeague": "Data Source=path/to/BowlingLeague.sqlite"
}
```

### 3. Run the API

From the project root:

```bash
cd backend/Mission_10_Assignment/Mission_10_Assignment
dotnet run --launch-profile http
```

The API runs at **http://localhost:5241**. Swagger UI: http://localhost:5241/swagger

### 4. Run the React app

In a **separate terminal**:

```bash
cd frontend
npm install
npm run dev
```

The app runs at **http://localhost:5173**

## Project Structure

```
Mission_10_Assignment/
├── backend/                    # ASP.NET API
│   └── Mission_10_Assignment/
│       └── Mission_10_Assignment/
│           ├── Controllers/    # BowlersController
│           ├── Models/         # Bowler model
│           ├── BowlingLeague.sqlite
│           └── appsettings.json
├── frontend/                   # React app
│   └── src/
│       ├── components/         # Heading, BowlerTable
│       ├── App.tsx
│       └── main.tsx
└── README.md
```

## API Endpoints

| Method | Endpoint       | Description                                |
|--------|----------------|--------------------------------------------|
| GET    | /api/bowlers   | Returns all bowlers on Marlins or Sharks   |
