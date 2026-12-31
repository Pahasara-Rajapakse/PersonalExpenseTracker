// 1. Initialize database and create table
export async function initDatabase(db) {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      amount REAL NOT NULL,
      category TEXT NOT NULL,
      date TEXT NOT NULL
    );
  `);
}

// 2. Create: Insert a new expense
export async function addExpense(db, title, amount, category) {
  const date = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  await db.runAsync(
    'INSERT INTO expenses (title, amount, category, date) VALUES (?, ?, ?, ?)',
    [title, amount, category, date]
  ); // Use runAsync for INSERT
}

// 3. Read: Fetch expenses with Category Filter + Search Query
export async function getFilteredExpenses(db, category, searchQuery) {
  const likeQuery = `%${searchQuery.trim()}%`;

  if (category === 'All') {
    return await db.getAllAsync(
      'SELECT * FROM expenses WHERE title LIKE ? ORDER BY id DESC',
      [likeQuery]
    ); // Use getAllAsync for SELECT
  }

  return await db.getAllAsync(
    'SELECT * FROM expenses WHERE category = ? AND title LIKE ? ORDER BY id DESC',
    [category, likeQuery]
  ); // Use getAllAsync for SELECT
}

// 4. Update: Edit an existing expense
export async function updateExpense(db, id, title, amount, category) {
  await db.runAsync(
    'UPDATE expenses SET title = ?, amount = ?, category = ? WHERE id = ?',
    [title, amount, category, id]
  ); // Use runAsync for UPDATE
}

// 5. Delete: Remove an expense by ID
export async function deleteExpense(db, id) {
  await db.runAsync('DELETE FROM expenses WHERE id = ?', [id]);
} // Use runAsync for DELETE

// 6. Aggregate: Total spent (respects active category filter & search)
export async function getFilteredTotal(db, category, searchQuery) {
  const likeQuery = `%${searchQuery.trim()}%`;

  if (category === 'All') {
    const result = await db.getFirstAsync(
      'SELECT SUM(amount) as total FROM expenses WHERE title LIKE ?',
      [likeQuery]
    );
    return result?.total ?? 0; // Use getFirstAsync for aggregate queries
  }

  const result = await db.getFirstAsync(
    'SELECT SUM(amount) as total FROM expenses WHERE category = ? AND title LIKE ?',
    [category, likeQuery]
  ); // Use getFirstAsync for aggregate queries
  return result?.total ?? 0;
}