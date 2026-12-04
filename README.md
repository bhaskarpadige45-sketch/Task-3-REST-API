# Internship REST API

A REST API built using Node.js, Express.js, and SQLite to manage internship records.

## Features

- Create a new internship
- Get all internships
- Get internship by ID
- Update internship details
- Delete an internship
- Pagination support
- Input validation
- SQLite database persistence

## Technologies Used

- Node.js
- Express.js
- SQLite
- better-sqlite3

## Installation

1. Clone or download this repository.
2. Open the project folder in the terminal.
3. Install dependencies:

   npm install

4. Start the server:

   node server.js

5. Open:

   http://localhost:3001

## API Endpoints

| Method | Endpoint             | Description          |
| ------ | -------------------- | -------------------- |
| GET    | /api/internships     | Get all internships  |
| GET    | /api/internships/:id | Get internship by ID |
| POST   | /api/internships     | Create internship    |
| PUT    | /api/internships/:id | Update internship    |
| DELETE | /api/internships/:id | Delete internship    |

## Pagination

Example:

GET /api/internships?page=1&limit=2

## Validation

- Required fields are checked.
- Duplicate internship IDs are rejected.
- Openings must be a non-negative integer.
- Missing records return 404.
- Invalid input returns 400.

## Database

SQLite is used for persistent storage.

The database table is named `internships`.

## Success

The API returns JSON responses with status and message/data fields.
