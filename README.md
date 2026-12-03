# Banking Management System

## Project Overview

The Banking Management System is a web application that uses a MySQL database to store and manage banking 
information including customers, accounts, transactions, loans, employees, and branches. Users can view banking records through a web interface directly entering SQL commands. The application supports searching, updating, JOIN queries, and
summary reports.

## Application Features

The application allows users to:

- View customer records
- Search customers by first name, last name, or full name
- Add new customers, accounts, and loans
- Update existing customer information
- View account and loan records
- Update account information
- View customer transactions
- View bank branches and their employees
- View a customer accounts summary using a JOIN query
- View an account summary report using GROUP BY, COUNT, and SUM
- Validate user input
- Handle duplicate customer email addresses and other invalid input

## Technologies Used

- JavaScript
- HTML
- CSS
- Node.js
- Express.js
- MySQL
- MySQL Workbench
- Bootstrap

Visual Studio Code was used to develop and edit the project files, but any text editor may be used.

## Prerequisites

Before running the application, make sure the following are installed:

- Node.js
- MySQL Server
- MySQL Workbench
- A text or code editor of your choice
- A modern web browser such as Google Chrome, Safari, etc.

## Database Files
This project includes two SQL files used to recreate the databse:
- `schema.sql` - Creates the `banking_system` database and all required tables, primary keys, foreign keys, and constraints.
- `sample_data.sql` - Inserts the sample customer, account, transaction, loan, employee, and branch records used by the application.

## Database Setup

1. Open MySQL Workbench.
2. Run `schema.sql` to create the `banking_system` database and its tables.
3. Run `sample_data.sql` to populate the database with sample data.
4. Confirm that the `banking_system` database was created successfully.

The database contains the following tables:

- CUSTOMER
- BRANCH
- EMPLOYEE
- ACCOUNT
- TRANSACTION
- LOAN

## Application Configuration

Open `DAO.js` and configure the MySQL connection using the settings for your local MySQL installation.

The connection should use:

- Host: `127.0.0.1`
- Port: `3306`
- Database: `banking_system`
- Your local MySQL username
- Your local MySQL password

Do not share or upload your personal MySQL password publicly.

## Install Dependencies

Open a terminal in the Banking Management System project folder and run:

```text
npm install
```

This installs the Node.js dependencies required by the application.

## Start the Application

From the project folder, run:

```text
node index.js
```

When the server starts successfully, the terminal should display:

```text
server has started on port 3000
```

## Open the Application

Open a web browser and go to:

```text
http://localhost:3000
```

The application was tested locally on Windows using Google Chrome.

