# Quick Start Guide - Finance Tracker

## Running Locally

### Step 1: Install Dependencies

Open your terminal/command prompt in the project folder and run:

```bash
npm install
```

This will install:
- express (web server)
- sqlite3 (database)
- cors (cross-origin resource sharing)

### Step 2: Start the Server

```bash
npm start
```

You should see:
```
Connected to SQLite database
Server running on http://localhost:3001
```

### Step 3: Access the Application

Open your browser and go to:
```
http://localhost:3001
```

You should now see the FinanceFlow application!

## How It Works

- The server runs on port 3001
- It serves both the API (at `/api/*`) and the frontend (at `/`)
- The SQLite database file (`finance.db`) is created automatically in the project folder
- All your data is stored in this database file

## File Structure

```
finance-tracker/
├── server.js          # Backend server + API
├── index.html         # Frontend application
├── package.json       # Dependencies
├── finance.db         # Database (created automatically)
├── README.md          # Documentation
└── .gitignore         # Git ignore rules
```

## Using the Application

### Adding Expenses
1. Click on "Expenses" tab
2. Fill in the form (description, amount, date, type, category)
3. Click "Add Expense"
4. Your expense appears in the list on the right

### Adding Income
1. Click on "Incomes" tab
2. Fill in the form (description, amount, date, type, source)
3. Click "Add Income"
4. Your income appears in the list on the right

### Generating Reports
1. Click on "Reports" tab
2. Select your date range (start and end date)
3. Click "Generate"
4. View your financial summary and variance analysis

## Troubleshooting

### Port Already in Use
If you see "Port 3001 is already in use":

**Option 1: Stop the other process**
- On Mac/Linux: `lsof -ti:3001 | xargs kill`
- On Windows: Find and close the process using port 3001

**Option 2: Use a different port**
Edit `server.js` and change:
```javascript
const PORT = process.env.PORT || 3002; // Changed to 3002
```

### Cannot GET /
If you see this error:
- Make sure you're accessing `http://localhost:3001` (not just `localhost:3001`)
- Make sure the server is running (you should see the startup messages)
- Try restarting the server

### Database Errors
If you get database errors:
- Delete the `finance.db` file
- Restart the server (it will create a fresh database)

### Dependencies Not Found
If you get "Cannot find module" errors:
- Make sure you ran `npm install` first
- Delete `node_modules` folder and run `npm install` again

## Stopping the Server

Press `Ctrl + C` in the terminal to stop the server.

## Next Steps

Once everything works locally, you can:
1. Push your code to GitHub (see GITHUB-DEPLOYMENT-GUIDE.md)
2. Deploy to Render for free hosting
3. Share your app with others!

## Common Questions

**Q: Where is my data stored?**
A: In the `finance.db` file in your project folder.

**Q: Can I access the database directly?**
A: Yes! Download SQLite browser from https://sqlitebrowser.org/ and open `finance.db`

**Q: How do I backup my data?**
A: Just copy the `finance.db` file to a safe location.

**Q: Can multiple people use this at once?**
A: Locally, only one person at a time. Once deployed to Render, multiple users can access it, but they'll all see the same data (it's not multi-user with separate accounts).

**Q: The frontend looks different than expected**
A: Make sure you're using a modern browser (Chrome, Firefox, Safari, Edge). The app uses modern CSS features.

## Development Tips

### Making Changes

After editing any file:
1. Stop the server (`Ctrl + C`)
2. Restart it (`npm start`)
3. Refresh your browser

### Viewing Logs

The server logs all requests to the console. Watch for:
- API calls (GET, POST, PUT, DELETE)
- Database operations
- Any errors

### Testing the API Directly

You can test API endpoints using curl or Postman:

```bash
# Get all expenses
curl http://localhost:3001/api/expenses

# Add an expense
curl -X POST http://localhost:3001/api/expenses \
  -H "Content-Type: application/json" \
  -d '{"description":"Test","amount":50,"date":"2024-02-15","type":"actual"}'
```

## Production Deployment

When deploying to Render:
- The app will run on the port Render assigns (via `process.env.PORT`)
- The database will persist between restarts
- The app will be accessible via your Render URL (e.g., `your-app.onrender.com`)

See GITHUB-DEPLOYMENT-GUIDE.md for full deployment instructions.
