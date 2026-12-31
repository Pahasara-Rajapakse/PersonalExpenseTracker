# Personal Expense Tracker

Personal Expense Tracker is a cross-platform mobile application built with Expo and React Native for recording, organizing, and reviewing personal expenses. The app stores all expense data locally using Expo SQLite, allowing users to add entries, search their history, filter spending by category, and update or delete existing records.

This project was developed as a lab exercise for Mobile Application Development and demonstrates a complete local CRUD (Create, Read, Update, and Delete) workflow in React Native.

## Features

- **Add expenses** with a title, amount, and category
- **Edit expenses** by selecting an existing expense card
- **Delete expenses** directly from the expense list
- **Automatic dates** generated when a new expense is created
- **Category organization** with:
  - Food
  - Transport
  - Bills
  - Other
- **Category filtering** to view spending in one category or all categories
- **Title search** to quickly find matching expenses
- **Live filtered totals** that update based on the selected category and search query
- **Local SQLite persistence**, so records remain available after the app is closed
- **Responsive mobile interface** with a summary card, form controls, filter chips, and scrollable expense list
- **Input validation** for empty titles and invalid or non-positive amounts

## Screens and User Flow

The app uses a single main screen containing the complete expense-management workflow.

1. Enter an expense title and amount.
2. Choose a category.
3. Tap **Add Expense** to save the record.
4. Use the search field or category chips to narrow the displayed expenses.
5. Review the live total at the top of the screen.
6. Tap an expense card to load it into edit mode.
7. Change the title, amount, or category, then select **Update Expense**.
8. Use **Cancel** to exit edit mode or **Delete** to remove an expense.

## Technology Stack

| Technology | Purpose |
|---|---|
| Expo SDK 58 | Application tooling and platform integration |
| React Native 0.88 | Cross-platform mobile UI |
| React 19 | Component and state management |
| Expo Router | File-based routing and screen navigation |
| Expo SQLite | On-device relational database storage |
| TypeScript | Typed application and routing code |
| JavaScript | SQLite database helper functions |

## Project Structure

```text
PersonalExpenseTracker/
├── assets/
│   └── images/              # App icons and splash assets
├── src/
│   ├── app/
│   │   ├── _layout.tsx      # Root layout and SQLite provider
│   │   └── index.tsx        # Expense tracker screen and UI
│   └── db/
│       └── database.js      # Database initialization and SQL operations
├── app.json                 # Expo application configuration
├── package.json             # Dependencies and npm scripts
├── package-lock.json        # Reproducible npm dependency versions
└── README.md
```

## Database Design

The app creates a local database named `expenses.db` and enables SQLite write-ahead logging for safer, more efficient database operations.

### Expenses Table

| Column | SQLite Type | Description |
|---|---|---|
| `id` | INTEGER | Primary key; automatically incremented |
| `title` | TEXT | Expense description |
| `amount` | REAL | Expense amount |
| `category` | TEXT | One of the available expense categories |
| `date` | TEXT | Creation date in `YYYY-MM-DD` format |

The table is created automatically when the application first initializes the SQLite provider:

```sql
CREATE TABLE IF NOT EXISTS expenses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  amount REAL NOT NULL,
  category TEXT NOT NULL,
  date TEXT NOT NULL
);
```

## Application Architecture

- `_layout.tsx` wraps the app in `SQLiteProvider` and initializes the database.
- `index.tsx` manages form state, active filters, search text, editing state, and rendered expense data.
- `database.js` separates database operations from UI code and contains reusable functions for insert, select, update, delete, filtering, searching, and totals.
- React state triggers data reloads whenever the category or search query changes.
- SQLite queries return the latest matching records in descending ID order.
- Summary totals are calculated from the same category and search conditions used by the expense list.

## Prerequisites

Before running the project, install:

- **Node.js** (LTS is recommended)
- **npm** (included with Node.js)
- **Expo Go** on a physical device, or an emulator/simulator:
  - Android Studio and an Android Emulator
  - Xcode and iOS Simulator on macOS

Alternatively, the project can be opened in a compatible web browser.

## Installation

1. Clone the repository or download the project files.

2. Open a terminal in the project directory:

   ```powershell
   cd "PersonalExpenseTracker"
   ```

3. Install dependencies:

   ```powershell
   npm install
   ```

4. Start the Expo development server:

   ```powershell
   npx expo start
   ```

5. Run the app:
   - Press `a` for Android
   - Press `i` for iOS when running on macOS
   - Press `w` for web
   - Scan the QR code with Expo Go for a physical device

## NPM Scripts

| Command | Description |
|---|---|
| `npm start` | Start the Expo development server |
| `npm run android` | Start Expo and open the Android app target |
| `npm run ios` | Start Expo and open the iOS app target |
| `npm run web` | Start the app in a web browser |
| `npm run lint` | Run the Expo lint configuration |

You can run Expo commands directly, for example:

```powershell
npx expo start
npx expo lint
npx tsc --noEmit
```

## SQLite Operations

The database helper module provides the following operations:

- `initDatabase(db)` - creates the expenses table and enables WAL mode
- `addExpense(db, title, amount, category)` - inserts a new expense
- `getFilteredExpenses(db, category, searchQuery)` - retrieves matching expenses
- `updateExpense(db, id, title, amount, category)` - updates an existing expense
- `deleteExpense(db, id)` - removes an expense
- `getFilteredTotal(db, category, searchQuery)` - calculates the visible filtered total

Parameterized SQL queries are used for title, category, and ID values to safely pass user input into SQLite.

## Validation and Error Handling

Before saving an expense, the app verifies that:

- The title is not empty or whitespace-only
- The amount is a valid number
- The amount is greater than zero

Invalid input is shown through an alert dialog and is not stored in SQLite.

## Data Storage and Privacy

Expenses are stored locally on the device in an SQLite database. The app does not currently use accounts, a remote API, cloud synchronization, analytics, or a third-party database service. Data remains on the device until it is deleted through the app or the app's local storage is cleared.

Clearing app storage or uninstalling the application may permanently remove all saved expense records.

## Known Limitations

- Expense dates are assigned automatically and cannot be selected manually.
- The application does not support data export or backup.
- No user accounts or multi-device synchronization are included.
- The app does not provide charts or advanced spending reports.
- Currency is displayed in Sri Lankan Rupees (`Rs.`) and is not configurable.
- Records are not grouped by month or year in the current interface.

## Troubleshooting

### Expo or packages will not start

Ensure dependencies are installed and the Expo development server is restarted:

```powershell
npm install
npx expo start --clear
```

### Android or iOS target cannot be opened

Confirm that an emulator or simulator is running before pressing `a` or `i`. Physical devices can use Expo Go and the QR code instead.

### Database changes are not appearing

Stop the server and clear the Expo cache:

```powershell
npx expo start --clear
```

If the app schema or stored data has been modified for development purposes, clearing the app's local storage or reinstalling Expo Go may be required.

## Future Enhancements

Possible improvements include:

- Custom and date-range filtering
- Expense editing for the date field
- Category summaries and charts
- Monthly and yearly spending reports
- CSV or JSON export
- Budget limits and spending alerts
- Multiple currencies
- Cloud backup and account synchronization
- Automated unit and integration tests

## License

No license has been specified for this project. All rights remain with the repository owner unless a license is added.