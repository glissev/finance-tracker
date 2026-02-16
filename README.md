# FinanceFlow - Financial Tracking Application

A modern web application for tracking income and expenses with expected vs actual comparison and comprehensive reporting capabilities.

## Features

### Core Functionality
- **Expense Tracking**: Record expenses with amount, date, category, and type (expected/actual)
- **Income Tracking**: Record income with amount, date, source, and type (expected/actual)
- **Data Persistence**: All entries are stored in a SQLite database on the server
- **Period Reports**: Generate detailed financial reports for any date range

### Reports Include
- Expected vs Actual income comparison
- Expected vs Actual expense comparison
- Variance analysis
- Balance calculations
- Summary statistics

### Technical Features
- RESTful API with full CRUD operations
- Server-side data persistence with SQLite
- Responsive React frontend
- Real-time data updates
- Clean, modern UI with animations

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. **Install dependencies**:
```bash
npm install
```

2. **Start the backend server**:
```bash
npm start
```

The server will run on `http://localhost:3001`

The SQLite database (`finance.db`) will be created automatically in the project directory.

### Frontend Setup

1. **Open the frontend**:
Simply open `index.html` in your web browser.

The frontend will connect to the backend API at `http://localhost:3001`

## API Documentation

### Base URL
```
http://localhost:3001/api
```

### Endpoints

#### Expenses

**Get all expenses**
```
GET /expenses
Query params: ?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD&type=expected|actual
```

**Create expense**
```
POST /expenses
Body: {
  "description": "Office supplies",
  "amount": 50.00,
  "date": "2024-02-12",
  "type": "actual",
  "category": "Office"
}
```

**Update expense**
```
PUT /expenses/:id
Body: { same as create }
```

**Delete expense**
```
DELETE /expenses/:id
```

#### Incomes

**Get all incomes**
```
GET /incomes
Query params: ?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD&type=expected|actual
```

**Create income**
```
POST /incomes
Body: {
  "description": "Monthly salary",
  "amount": 5000.00,
  "date": "2024-02-12",
  "type": "actual",
  "source": "Company XYZ"
}
```

**Update income**
```
PUT /incomes/:id
Body: { same as create }
```

**Delete income**
```
DELETE /incomes/:id
```

#### Reports

**Generate report**
```
GET /reports?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
```

Returns:
```json
{
  "period": {
    "startDate": "2024-02-01",
    "endDate": "2024-02-29"
  },
  "expenses": {
    "expected": { "total": 1000, "count": 5 },
    "actual": { "total": 950, "count": 4 }
  },
  "incomes": {
    "expected": { "total": 5000, "count": 1 },
    "actual": { "total": 5200, "count": 1 }
  },
  "summary": {
    "expectedExpenses": 1000,
    "actualExpenses": 950,
    "expectedIncomes": 5000,
    "actualIncomes": 5200,
    "expectedBalance": 4000,
    "actualBalance": 4250,
    "expenseVariance": -50,
    "incomeVariance": 200
  }
}
```

## Usage Guide

### Adding an Expense

1. Navigate to the **Expenses** tab
2. Fill in the form:
   - **Description**: What the expense is for
   - **Amount**: The cost
   - **Date**: When it occurred/will occur
   - **Type**: Select "Actual" for completed expenses or "Expected" for planned expenses
   - **Category**: Optional grouping (e.g., "Food", "Transport", "Office")
3. Click **Add Expense**

### Adding Income

1. Navigate to the **Incomes** tab
2. Fill in the form:
   - **Description**: What the income is for
   - **Amount**: The amount received/expected
   - **Date**: When it was/will be received
   - **Type**: Select "Actual" for received income or "Expected" for anticipated income
   - **Source**: Optional (e.g., "Salary", "Freelance", "Investment")
3. Click **Add Income**

### Generating Reports

1. Navigate to the **Reports** tab
2. Select your date range:
   - **Start Date**: Beginning of the period
   - **End Date**: End of the period
3. Click **Generate**

The report will show:
- Total expected and actual incomes
- Total expected and actual expenses
- Balance calculations
- Variance analysis showing differences between expected and actual

### Understanding Variance

- **Positive Income Variance**: You earned more than expected ✅
- **Negative Income Variance**: You earned less than expected ⚠️
- **Positive Expense Variance**: You spent more than planned ⚠️
- **Negative Expense Variance**: You spent less than planned ✅

## Project Structure

```
finance-tracker/
├── server.js           # Backend API server
├── package.json        # Node.js dependencies
├── index.html          # Frontend React application
├── finance.db          # SQLite database (created on first run)
└── README.md          # This file
```

## Database Schema

### Expenses Table
```sql
CREATE TABLE expenses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  description TEXT NOT NULL,
  amount REAL NOT NULL,
  date TEXT NOT NULL,
  type TEXT CHECK(type IN ('expected', 'actual')) NOT NULL,
  category TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### Incomes Table
```sql
CREATE TABLE incomes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  description TEXT NOT NULL,
  amount REAL NOT NULL,
  date TEXT NOT NULL,
  type TEXT CHECK(type IN ('expected', 'actual')) NOT NULL,
  source TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

## Customization

### Changing the Port

Edit `server.js`:
```javascript
const PORT = 3001; // Change to your desired port
```

Also update the API URL in `index.html`:
```javascript
const API_URL = 'http://localhost:YOUR_PORT/api';
```

### Adding Categories

The application supports free-text categories. You can modify the frontend to include a dropdown with predefined categories by editing the form in `index.html`.

## Troubleshooting

**Problem**: Cannot connect to backend
- **Solution**: Ensure the backend server is running on port 3001
- Check for CORS errors in the browser console

**Problem**: Database errors
- **Solution**: Delete `finance.db` and restart the server to recreate the database

**Problem**: Data not persisting
- **Solution**: Verify the backend server has write permissions in the directory

## Future Enhancements

Potential features to add:
- User authentication
- Multiple currencies
- Budget tracking
- Charts and visualizations
- Export to CSV/PDF
- Recurring entries
- Categories management
- Multi-user support
- Mobile app

## License

MIT License - feel free to use and modify as needed.

## Support

For issues or questions, please check:
1. Ensure all dependencies are installed
2. Verify the server is running
3. Check browser console for errors
4. Review API responses in Network tab
