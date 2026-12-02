# Famous Quotes Search - CST 336 Lab 5

This Express application searches the `q_quotes` and `q_authors` MySQL tables by keyword, author, category, and likes range. Author names in search results open a Bootstrap modal. The modal loads the complete author record through the local API route `/api/author/:id` using Fetch in `public/js/scripts.js`.

## Local setup

1. Create a MySQL database.
2. Run `database/quote_search.sql` in that database.
3. Copy `.env.example` to `.env` and fill in the database values.
4. Run `npm install`.
5. Run `npm start`.
6. Open `http://localhost:3000`.

## Render settings

Build command: `npm install`

Start command: `npm start`

Add these environment variables in Render: `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, and `DB_PORT`.
