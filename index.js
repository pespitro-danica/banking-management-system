const express = require('express');
const app = express();
const cors = require('cors');

const AppDAO = require('./DAO');
// const Repository = require('./Repository');
// const Todo = require('./model');

app.use(express.static('public'));

// middleware
app.use(cors());
app.use(express.json());

//ROUTES

//get all customers
app.get('/customers', async (req, res) => {
  try {
    //console.log('try to fetch');
    const customers = await dao.run('SELECT * FROM CUSTOMER');
    //console.log('get all todos ', allTodos);
    res.json(customers);
  } catch (err) {
    console.log(err.message);
  }
});

// get all accounts
app.get('/accounts', async (req, res) => {
  try {
    //console.log('try to fetch');
    const accounts = await dao.run('SELECT * FROM ACCOUNT');
    //console.log('get all todos ', allTodos);
    res.json(accounts);
  } catch (err) {
    console.log(err.message);
  }
});

// get all branches
app.get('/branches', async (req, res) => {
  try {
    //console.log('try to fetch');
    const branches = await dao.run('SELECT * FROM BRANCH');
    //console.log('get all todos ', allTodos);
    res.json(branches);
  } catch (err) {
    console.log(err.message);
  }
});

// get all employees
app.get('/employees', async (req, res) => {
  try {
    //console.log('try to fetch');
    const employees = await dao.run('SELECT * FROM EMPLOYEE');
    //console.log('get all todos ', allTodos);
    res.json(employees);
  } catch (err) {
    console.log(err.message);
  }
});

// search customer by first_name or last_name
app.get('/customers/search/:name', async (req, res) => {
  try {
    const { name } = req.params;

    console.log('Searching for name:', name);
    const nameParts = name.trim().split(' ');  
    let customers;
    
    if (nameParts.length >= 2) {
      const firstName = nameParts[0];
      const lastName = nameParts.slice(1).join(' '); // Join the remaining parts as last name
    
      customers = await dao.run(
      `SELECT * FROM CUSTOMER 
       WHERE first_name = ? OR last_name = ?`, 
       [firstName, lastName]
    );
    } else {
      customers = await dao.run(
      `SELECT * FROM CUSTOMER 
       WHERE first_name = ? OR last_name = ?`, 
       [name, name]
    );
    }

    
    res.json(customers);
  } catch (err) {
    console.log(err.message);
  }
});

// add a new customer
app.post('/customers', async (req, res) => {
  try {
    const { 
      first_name,
      last_name,
      date_of_birth,
      phone_number,
      email,
      address
     } = req.body;

// new customer input validations
if (!first_name || !last_name || !email) {
  return res.status(400).json({
    message: 'First name, last name, and email are required.'
  });
}

const dateFormat = /^\d{4}-\d{2}-\d{2}$/;
const phoneFormat = /^\d{3}-\d{3}-\d{4}$/;
const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (date_of_birth && !dateFormat.test(date_of_birth)) {
  return res.status(400).json({
    message: 'Date of Birth must be in YYYY-MM-DD format.'
  });
}

if (phone_number && !phoneFormat.test(phone_number)) {
  return res.status(400).json({
    message: 'Phone Number muct be in XXX-XXX-XXXX format.'
  });
}

if (!emailFormat.test(email)) {
  return res.status(400).json({
    message: 'Please neter a valid email address.'
  });
}
    const newCustomer = await dao.run(
      `INSERT INTO CUSTOMER (first_name, last_name, date_of_birth, phone_number, email, address)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        first_name,
        last_name,
        date_of_birth,
        phone_number,
        email,
        address
      ]
    );

    console.log('Received customer: ', req.body);

    res.json(newCustomer);
  } catch (err) {
    console.log(err.message);

    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        message: 'The email you input is already in use.'
      });
    }
    res.status(500).json({
      message: 'Unable to add customer.'
    });
  }
});

//update customer info by id
app.put('/customers/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { 
      first_name,
      last_name,
      date_of_birth,
      phone_number,
      email,
      address
     } = req.body;

    const updateCustomer = await dao.run(
      `UPDATE CUSTOMER SET 
        first_name = ?,
        last_name = ?,
        date_of_birth = ?,
        phone_number = ?,
        email = ?,
        address = ?
      WHERE customer_id = ?`,
    [
      first_name,
      last_name,
      date_of_birth,
      phone_number,
      email,
      address,
      id
    ]
    );
    // console.log("update todo ", updateTodo);
    res.json(updateCustomer);
  } catch (err) {
    console.error(err.message);
  }
});

// add a new account
app.post('/accounts', async (req, res) => {
  try {
    const { 
      account_type,
      balance,
      open_date,
      status,
      branch_id,
      customer_id
     } = req.body;

  // new account input validation
  if (!account_type || balance === '' || !open_date || !branch_id || !customer_id) {
    return res.status(400).json({
      message: 'Please complete all required fields.'
    });
  }

  if (account_type !== 'Checking' && account_type !== 'Savings') {
    return res.status(400).json({
      message: 'Account Type must be Checking or Savings.'
    });
  }

  if (isNaN(balance) || Number(balance) < 0) {
    return res.status(400).json({
      message: 'Please enter a valid balance.'
    });
  }

  const dateFormat = /^\d{4}-\d{2}-\d{2}$/;

  if (!dateFormat.test(open_date)) {
    return res.status(400).json({
      message: 'Open Date must be in YYYY-MM-DD format.'
    });
  }

    const newAccount = await dao.run(
      `INSERT INTO ACCOUNT (account_type, balance, open_date, status, branch_id, customer_id)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        account_type,
        balance,
        open_date,
        status,
        branch_id,
        customer_id
      ]
    );

    console.log('Received account: ', req.body);

    res.json(newAccount);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({
      message: 'Unable to add account.'
    });
  }
});

//update account info by id
app.put('/accounts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { 
      account_type,
      balance,
     // open_date,
      status,
      branch_id,
     } = req.body;

    const updateAccount = await dao.run(
      `UPDATE ACCOUNT SET 
        account_type = ?,
        balance = ?,
        status = ?,
        branch_id = ?
      WHERE account_id = ?`,
    [
      account_type,
      balance,
      status,
      branch_id,
      id
    ]
    );
    // console.log("update todo ", updateTodo);
    res.json(updateAccount);
  } catch (err) {
    console.error(err.message);
  }
});


// add a new loan
app.post('/loans', async (req, res) => {
  try {
    const { 
      loan_type,
      loan_amount,
      interest_rate,
      start_date,
      status,
      customer_id,
      employee_id,
     } = req.body;

    // new loan input validation
    if (!loan_type || 
        loan_amount === '' ||
        interest_rate === '' || 
        !start_date || 
        !status || 
        !customer_id ||
        !employee_id
      ) {
        return res.status(400).json({
          message: 'Please complete all required fields.'
      });
    }

    if (isNaN(loan_amount) || Number(loan_amount) <= 0) {
      return res.status(400).json({
        message: 'Please enter a valid loan amount.'
      });
    }

    if (isNaN(interest_rate) || Number(interest_rate) < 0) {
      return res.status(400).json({
        message: 'Please enter a valid interest rate.'
      });
    }

    const dateFormat = /^\d{4}-\d{2}-\d{2}$/;

    if (!dateFormat.test(start_date)) {
      return res.status(400).json({
        message: 'Start Date must be in YYYY-MM-DD format.'
      });
    }

    const newLoan = await dao.run(
      `INSERT INTO LOAN (loan_type, loan_amount, interest_rate, start_date, status, customer_id, employee_id)
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        loan_type,
        loan_amount,
        interest_rate,
        start_date,
        status,
        customer_id,
        employee_id
      ]
    );

    console.log('Received loan: ', req.body);

    res.json(newLoan);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({
      message: 'Unable to add loan.'
    });
  }
});

//update loan status by id
app.put('/loans/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (status !== 'Active' && status !== 'Paid') {
      return res.status(400).json({
        message: 'Please select a valid status: Active or Paid.'
      });
    }

    const updateLoan = await dao.run(
      `UPDATE LOAN 
      SET status = ?
      WHERE loan_id = ?`,
    [status, id]
    );
    // console.log("update todo ", updateTodo);
    res.json(updateLoan);
  } catch (err) {
    console.error(err.message);
  }
});

// JOIN view -> customer accounts summary
app.get('/customer-accounts', async (req, res) => {
  try {
    const customerAccounts = await dao.run(
      `SELECT CUSTOMER.first_name,
              CUSTOMER.last_name,
              ACCOUNT.account_id,
              ACCOUNT.account_type,
              ACCOUNT.balance
      FROM CUSTOMER
      JOIN ACCOUNT
      ON CUSTOMER.customer_id = ACCOUNT.customer_id`
    );

    res.json(customerAccounts);
  } catch (err) {
    console.log(err.message);
  }
});

// GROUP BY view summary report of accounts
app.get('/account-summary', async (req, res) => {
  try {
    const accountSummary = await dao.run(
      `SELECT account_type,
              COUNT(*) AS number_of_accounts,
              SUM(balance) AS total_balance
      FROM ACCOUNT
      GROUP BY account_type;`
    );

    res.json(accountSummary);
  } catch (err) {
    console.log(err.message);
  }
});

// JOIN view -> branches and employees
app.get('/branch-employees', async (req, res) => {
  try {
    const branchEmployees = await dao.run(
      `SELECT BRANCH.branch_id,
              BRANCH.branch_name,
              EMPLOYEE.employee_id,
              EMPLOYEE.first_name,
              EMPLOYEE.last_name,
              EMPLOYEE.job_title
      FROM BRANCH
      JOIN EMPLOYEE
      ON BRANCH.branch_id = EMPLOYEE.branch_id
      ORDER BY BRANCH.branch_name, EMPLOYEE.last_name`
    );

    res.json(branchEmployees);
  } catch (err) {
    console.log(err.message);
  }
});

// get all loads with customer, employee, and branch names
app.get('/loans', async (req, res) => {
  try {
    const loans = await dao.run(
      `SELECT LOAN.loan_id,
              LOAN.loan_type,
              LOAN.loan_amount,
              LOAN.interest_rate,
              LOAN.start_date,
              LOAN.status,
              CUSTOMER.first_name AS customer_first_name,
              CUSTOMER.last_name AS customer_last_name,
              EMPLOYEE.first_name AS employee_first_name,
              EMPLOYEE.last_name AS employee_last_name,
              BRANCH.branch_name
      FROM LOAN
      JOIN CUSTOMER
      ON LOAN.customer_id = CUSTOMER.customer_id
      JOIN EMPLOYEE
      ON LOAN.employee_id = EMPLOYEE.employee_id
      JOIN BRANCH
      ON EMPLOYEE.branch_id = BRANCH.branch_id
      ORDER BY LOAN.loan_id`
    );

    res.json(loans);
  } catch (err) {
    console.log(err.message);
  }
});

// LEFT JOIN view -> customer accounts summary
app.get('/customers/:id/transactions', async (req, res) => {
  try {
    const { id } = req.params;

    const customerTransactions = await dao.run(
      `SELECT
              ACCOUNT.account_id,
              ACCOUNT.account_type,
              ACCOUNT.balance,
              TRANSACTION.transaction_id,
              TRANSACTION.transaction_type,
              TRANSACTION.amount,
              TRANSACTION.transaction_date,
              TRANSACTION.description
      FROM ACCOUNT
      LEFT JOIN TRANSACTION
          ON ACCOUNT.account_id = TRANSACTION.account_id
      WHERE ACCOUNT.customer_id = ?
      ORDER BY ACCOUNT.account_id, TRANSACTION.transaction_date DESC`, [id]
    );

    res.json(customerTransactions);
  } catch (err) {
    console.log(err.message);
  }
});

const dao = new AppDAO();
app.listen(3000, () => {
  console.log('server has started on port 3000');
});

