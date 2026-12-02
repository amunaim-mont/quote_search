import express from "express";
import mysql from "mysql2/promise";
import "dotenv/config";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "famous_quotes",
  port: Number(process.env.DB_PORT || 3306),
  connectionLimit: 10,
  waitForConnections: true
});

async function getSearchOptions() {
  const [authors] = await pool.query(
    "SELECT authorId, firstName, lastName FROM q_authors ORDER BY lastName, firstName"
  );
  const [categories] = await pool.query(
    "SELECT DISTINCT category FROM q_quotes ORDER BY category"
  );
  return { authors, categories };
}

async function findQuotes(whereClause = "", values = []) {
  const sql = `
    SELECT q.quoteId, q.quote, q.category, q.likes,
           a.authorId, a.firstName, a.lastName
    FROM q_quotes q
    JOIN q_authors a ON q.authorId = a.authorId
    ${whereClause}
    ORDER BY q.quoteId
  `;
  const [rows] = await pool.query(sql, values);
  return rows;
}

app.get("/", async (req, res) => {
  try {
    const { authors, categories } = await getSearchOptions();
    res.render("index", { authors, categories, error: null });
  } catch (error) {
    console.error("Home page database error:", error.message);
    res.render("index", {
      authors: [],
      categories: [],
      error: "The database is not connected yet. Check your database settings."
    });
  }
});

app.get("/dbTest", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT CURDATE() AS today");
    res.json(rows);
  } catch (error) {
    console.error("Database error:", error.message);
    res.status(500).json({ error: "Database connection failed" });
  }
});

app.get("/searchByKeyword", async (req, res) => {
  try {
    const keyword = String(req.query.keyword || "").trim();
    const quotes = keyword
      ? await findQuotes("WHERE q.quote LIKE ?", [`%${keyword}%`])
      : [];
    res.render("results", { quotes, searchTitle: `Keyword: ${keyword || "(none)"}` });
  } catch (error) {
    console.error("Keyword search error:", error.message);
    res.status(500).send("Unable to search quotes.");
  }
});

app.get("/searchByAuthor", async (req, res) => {
  try {
    const authorId = Number.parseInt(req.query.authorId, 10);
    const quotes = Number.isInteger(authorId)
      ? await findQuotes("WHERE q.authorId = ?", [authorId])
      : [];
    res.render("results", { quotes, searchTitle: "Quotes by selected author" });
  } catch (error) {
    console.error("Author search error:", error.message);
    res.status(500).send("Unable to search quotes.");
  }
});

app.get("/searchByCategory", async (req, res) => {
  try {
    const category = String(req.query.category || "").trim();
    const quotes = category
      ? await findQuotes("WHERE q.category = ?", [category])
      : [];
    res.render("results", { quotes, searchTitle: `Category: ${category || "(none)"}` });
  } catch (error) {
    console.error("Category search error:", error.message);
    res.status(500).send("Unable to search quotes.");
  }
});

app.get("/searchByLikes", async (req, res) => {
  try {
    const min = Number.parseInt(req.query.minLikes, 10);
    const max = Number.parseInt(req.query.maxLikes, 10);
    const hasMin = Number.isInteger(min);
    const hasMax = Number.isInteger(max);
    let where = "";
    let values = [];

    if (hasMin && hasMax) {
      where = "WHERE q.likes BETWEEN ? AND ?";
      values = [min, max];
    } else if (hasMin) {
      where = "WHERE q.likes >= ?";
      values = [min];
    } else if (hasMax) {
      where = "WHERE q.likes <= ?";
      values = [max];
    }

    const quotes = where ? await findQuotes(where, values) : [];
    res.render("results", { quotes, searchTitle: "Quotes by likes" });
  } catch (error) {
    console.error("Likes search error:", error.message);
    res.status(500).send("Unable to search quotes.");
  }
});

app.get("/api/author/:id", async (req, res) => {
  try {
    const authorId = Number.parseInt(req.params.id, 10);
    if (!Number.isInteger(authorId)) {
      return res.status(400).json({ error: "Invalid author ID" });
    }
    const [rows] = await pool.query(
      "SELECT * FROM q_authors WHERE authorId = ?",
      [authorId]
    );
    if (rows.length === 0) return res.status(404).json({ error: "Author not found" });
    res.json(rows[0]);
  } catch (error) {
    console.error("Author API error:", error.message);
    res.status(500).json({ error: "Unable to retrieve author" });
  }
});

app.listen(PORT, () => {
  console.log(`Famous Quotes Search running on port ${PORT}`);
});
