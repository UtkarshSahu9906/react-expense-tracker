# Personal Expense Tracker

A responsive expense tracking application built with React.js that helps users manage daily expenses, track spending, and view monthly expense summaries.

## Features

- **Add Expenses:** Add expenses with title, amount, and category.
- **Edit Expenses:** Update existing expense details.
- **Delete Expenses:** Remove unwanted expense records.
- **Category Filtering:** Filter expenses by Food, Travel, Shopping, Bills, and Other.
- **Expense Summary:** View total expenses, monthly expenses, and total transactions.
- **Date Tracking:** Display the date of each expense.
- **LocalStorage:** Save expense records in the browser so they remain available after refreshing the page.
- **Responsive Design:** Use the application on desktop and mobile screens.

## Tech Stack

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- React Hooks (`useState`, `useEffect`)
- Browser LocalStorage
- Vite

## Project Structure

```text
react-expense-tracker/
│
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/UtkarshSahu9906/react-expense-tracker.git
```

### 2. Navigate to the project directory

```bash
cd react-expense-tracker
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to use the application.

## How It Works

- React `useState` manages expenses, form inputs, and category filters.
- React `useEffect` saves expense data to LocalStorage whenever the expenses state changes.
- JavaScript array methods such as `map()`, `filter()`, and `reduce()` handle editing, filtering, and calculating expense totals.
- LocalStorage keeps expense records available after a browser refresh.

## Screenshots

Add application screenshots here:

<!-- Example:
![Expense Tracker Dashboard](screenshots/dashboard.png)
-->

## Author

**Utkarsh Sahu**

GitHub: [UtkarshSahu9906](https://github.com/UtkarshSahu9906)