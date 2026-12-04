
const express = require("express");
const db = require("./database/db");

const app = express();

app.use(express.json());

// Get all internships with pagination
app.get("/api/internships", (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;

  if (page < 1 || limit < 1 || !Number.isInteger(page) || !Number.isInteger(limit)) {
    return res.status(400).json({
      status: "error",
      message: "Page and limit must be positive integers"
    });
  }

  const offset = (page - 1) * limit;

  const internships = db.prepare(
    "SELECT * FROM internships LIMIT ? OFFSET ?"
  ).all(limit, offset);

  const total = db.prepare(
    "SELECT COUNT(*) AS count FROM internships"
  ).get().count;

  res.json({
    status: "success",
    data: internships,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  });
});

// Get internship by ID
app.get("/api/internships/:id", (req, res) => {
  const internship = db.prepare(
    "SELECT * FROM internships WHERE id = ?"
  ).get(req.params.id);

  if (!internship) {
    return res.status(404).json({
      status: "error",
      message: "Internship not found"
    });
  }

  res.json({
    status: "success",
    data: internship
  });
});

// Create a new internship
app.post("/api/internships", (req, res) => {
  const {
    id,
    title,
    domain,
    mode,
    location,
    skills,
    openings
  } = req.body;

  if (!id || !title || !domain || !mode) {
    return res.status(400).json({
      status: "error",
      message: "ID, title, domain and mode are required"
    });
  }

  if (openings !== undefined &&
      (!Number.isInteger(openings) || openings < 0)) {
    return res.status(400).json({
      status: "error",
      message: "Openings must be a non-negative integer"
    });
  }

  const existing = db.prepare(
    "SELECT id FROM internships WHERE id = ?"
  ).get(id);

  if (existing) {
    return res.status(409).json({
      status: "error",
      message: "Internship ID already exists"
    });
  }

  db.prepare(`
    INSERT INTO internships
    (id, title, domain, mode, location, skills, openings)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(id, title, domain, mode, location || null, skills || null, openings ?? 0);

  res.status(201).json({
    status: "success",
    message: "Internship created successfully"
  });
});

// Update an internship
app.put("/api/internships/:id", (req, res) => {
  const {
    title,
    domain,
    mode,
    location,
    skills,
    openings
  } = req.body;

  if (!title || !domain || !mode) {
    return res.status(400).json({
      status: "error",
      message: "Title, domain and mode are required"
    });
  }

  if (openings !== undefined &&
      (!Number.isInteger(openings) || openings < 0)) {
    return res.status(400).json({
      status: "error",
      message: "Openings must be a non-negative integer"
    });
  }

  const result = db.prepare(`
    UPDATE internships
    SET title = ?, domain = ?, mode = ?,
        location = ?, skills = ?, openings = ?
    WHERE id = ?
  `).run(
    title,
    domain,
    mode,
    location || null,
    skills || null,
    openings ?? 0,
    req.params.id
  );

  if (result.changes === 0) {
    return res.status(404).json({
      status: "error",
      message: "Internship not found"
    });
  }

  res.json({
    status: "success",
    message: "Internship updated successfully"
  });
});

// Delete an internship
app.delete("/api/internships/:id", (req, res) => {
  const result = db.prepare(
    "DELETE FROM internships WHERE id = ?"
  ).run(req.params.id);

  if (result.changes === 0) {
    return res.status(404).json({
      status: "error",
      message: "Internship not found"
    });
  }

  res.json({
    status: "success",
    message: "Internship deleted successfully"
  });
});

// Home route
app.get("/", (req, res) => {
  res.send("Internship API is running!");
});

// Handle invalid JSON
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      status: "error",
      message: "Invalid JSON format"
    });
  }

  next(err);
});

// Start server
const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
