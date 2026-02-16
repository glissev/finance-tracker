const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize SQLite database
const db = new sqlite3.Database('./finance.db', (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Server is running',
    port: PORT,
    environment: process.env.NODE_ENV || 'development'
  });
});

// Create tables
function initializeDatabase() {
  db.run(`
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      description TEXT NOT NULL,
      amount REAL NOT NULL,
      date TEXT NOT NULL,
      type TEXT CHECK(type IN ('expected', 'actual')) NOT NULL,
      category TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS incomes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      description TEXT NOT NULL,
      amount REAL NOT NULL,
      date TEXT NOT NULL,
      type TEXT CHECK(type IN ('expected', 'actual')) NOT NULL,
      source TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

// EXPENSE ENDPOINTS

// Get all expenses
app.get('/api/expenses', (req, res) => {
  const { startDate, endDate, type } = req.query;
  
  let query = 'SELECT * FROM expenses WHERE 1=1';
  const params = [];
  
  if (startDate) {
    query += ' AND date >= ?';
    params.push(startDate);
  }
  
  if (endDate) {
    query += ' AND date <= ?';
    params.push(endDate);
  }
  
  if (type) {
    query += ' AND type = ?';
    params.push(type);
  }
  
  query += ' ORDER BY date DESC';
  
  db.all(query, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

// Create expense
app.post('/api/expenses', (req, res) => {
  const { description, amount, date, type, category } = req.body;
  
  if (!description || !amount || !date || !type) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  db.run(
    'INSERT INTO expenses (description, amount, date, type, category) VALUES (?, ?, ?, ?, ?)',
    [description, amount, date, type, category],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({ id: this.lastID });
      }
    }
  );
});

// Update expense
app.put('/api/expenses/:id', (req, res) => {
  const { id } = req.params;
  const { description, amount, date, type, category } = req.body;
  
  db.run(
    'UPDATE expenses SET description = ?, amount = ?, date = ?, type = ?, category = ? WHERE id = ?',
    [description, amount, date, type, category, id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({ changes: this.changes });
      }
    }
  );
});

// Delete expense
app.delete('/api/expenses/:id', (req, res) => {
  const { id } = req.params;
  
  db.run('DELETE FROM expenses WHERE id = ?', [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json({ changes: this.changes });
    }
  });
});

// INCOME ENDPOINTS

// Get all incomes
app.get('/api/incomes', (req, res) => {
  const { startDate, endDate, type } = req.query;
  
  let query = 'SELECT * FROM incomes WHERE 1=1';
  const params = [];
  
  if (startDate) {
    query += ' AND date >= ?';
    params.push(startDate);
  }
  
  if (endDate) {
    query += ' AND date <= ?';
    params.push(endDate);
  }
  
  if (type) {
    query += ' AND type = ?';
    params.push(type);
  }
  
  query += ' ORDER BY date DESC';
  
  db.all(query, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

// Create income
app.post('/api/incomes', (req, res) => {
  const { description, amount, date, type, source } = req.body;
  
  if (!description || !amount || !date || !type) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  db.run(
    'INSERT INTO incomes (description, amount, date, type, source) VALUES (?, ?, ?, ?, ?)',
    [description, amount, date, type, source],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({ id: this.lastID });
      }
    }
  );
});

// Update income
app.put('/api/incomes/:id', (req, res) => {
  const { id } = req.params;
  const { description, amount, date, type, source } = req.body;
  
  db.run(
    'UPDATE incomes SET description = ?, amount = ?, date = ?, type = ?, source = ? WHERE id = ?',
    [description, amount, date, type, source, id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({ changes: this.changes });
      }
    }
  );
});

// Delete income
app.delete('/api/incomes/:id', (req, res) => {
  const { id } = req.params;
  
  db.run('DELETE FROM incomes WHERE id = ?', [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json({ changes: this.changes });
    }
  });
});

// REPORT ENDPOINTS

// Get report for a period
app.get('/api/reports', (req, res) => {
  const { startDate, endDate } = req.query;
  
  if (!startDate || !endDate) {
    return res.status(400).json({ error: 'Start and end dates required' });
  }
  
  const report = {
    period: { startDate, endDate },
    expenses: {},
    incomes: {},
    summary: {}
  };
  
  // Get expenses
  db.all(
    'SELECT type, SUM(amount) as total, COUNT(*) as count FROM expenses WHERE date >= ? AND date <= ? GROUP BY type',
    [startDate, endDate],
    (err, expenseRows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      
      expenseRows.forEach(row => {
        report.expenses[row.type] = {
          total: row.total,
          count: row.count
        };
      });
      
      // Get incomes
      db.all(
        'SELECT type, SUM(amount) as total, COUNT(*) as count FROM incomes WHERE date >= ? AND date <= ? GROUP BY type',
        [startDate, endDate],
        (err, incomeRows) => {
          if (err) {
            return res.status(500).json({ error: err.message });
          }
          
          incomeRows.forEach(row => {
            report.incomes[row.type] = {
              total: row.total,
              count: row.count
            };
          });
          
          // Calculate summary
          const totalExpectedExpenses = report.expenses.expected?.total || 0;
          const totalActualExpenses = report.expenses.actual?.total || 0;
          const totalExpectedIncomes = report.incomes.expected?.total || 0;
          const totalActualIncomes = report.incomes.actual?.total || 0;
          
          report.summary = {
            expectedExpenses: totalExpectedExpenses,
            actualExpenses: totalActualExpenses,
            expectedIncomes: totalExpectedIncomes,
            actualIncomes: totalActualIncomes,
            expectedBalance: totalExpectedIncomes - totalExpectedExpenses,
            actualBalance: totalActualIncomes - totalActualExpenses,
            expenseVariance: totalActualExpenses - totalExpectedExpenses,
            incomeVariance: totalActualIncomes - totalExpectedIncomes
          };
          
          res.json(report);
        }
      );
    }
  );
});

// Serve static files (CSS, JS, images, etc.)
app.use(express.static(path.join(__dirname)));

// Serve the frontend HTML at root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Catch-all route - serve index.html for any other routes (for client-side routing)
app.get('*', (req, res) => {
  // Only serve index.html for non-API routes
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(__dirname, 'index.html'));
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`Static files served from: ${__dirname}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log('Closed database connection');
    process.exit(0);
  });
});
