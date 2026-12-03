// const { response } = require("express");

// set global variable customers
let customers = [];
let accounts = [];

// function to set customers
const setCustomers = (data) => {
  customers = data;
};

const setAccounts = (data) => {
  accounts = data;
}

// function to display customers
const displayCustomers = () => {
  customers.sort((a, b) => {
    return a.customer_id - b.customer_id;
  });

  const customerTable = document.querySelector('#customer-table');

  let tableHTML = '';
  customers.map((customer) => {
    const birthDate = new Date(customer.date_of_birth).toLocaleDateString();

    tableHTML += `
    <tr>
      <td>${customer.customer_id}</td>
      <td>${customer.first_name}</td>
      <td>${customer.last_name}</td>
      <td>${birthDate}</td>
      <td class="text-nowrap">${customer.phone_number}</td>
      <td>${customer.email}</td>
      <td>${customer.address}</td>
      <td>
      <button
        class="btn btn-warning"
        type="button"
        data-toggle="modal"
        data-target="#edit-customer-modal"
        onclick="editCustomer(${customer.customer_id})"
      >
        Edit
      </button>
      </td>
      <td>
      <button
        class="btn btn-info"
        type="button"
        data-toggle="modal"
        data-target="#customer-transactions-modal"
        onclick="viewCustomerTransactions(${customer.customer_id}, '${customer.first_name} ${customer.last_name}')"
      >
        View Transactions
      </button>
      </td>
    </tr>`;
  });
  customerTable.innerHTML = tableHTML;
};

// select all customers when the code first runs
console.log('start');
selectCustomers();
selectAccounts();
loadBranches();
loadCustomers();
loadLoanDropdowns();
selectLoans();
selectBranchEmployees();
console.log('started');

// The following are async function to select, insert, update and delete todos
// select all customers
async function selectCustomers() {
  // use try... catch... to catch error
  try {
    console.log('try to select customers');
    // GET all todos from "http://localhost:3000/customers"
    const response = await fetch('http://localhost:3000/customers', {
      // const response = await fetch("/todos", {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    // connect to heroku, remove localhost:port
    // const response = await fetch("/todos")
    const jsonData = await response.json();

    setCustomers(jsonData);
    displayCustomers();
  } catch (err) {
    console.log(err.message);
  }
}

// search customer by first name or last name
async function searchCustomer() {
  // read the todo description from input
  const searchBox = document.querySelector('#customer-search');
  const name = searchBox.value;

  //console.log('Search book value:', JSON.stringify(lastName));

  // use try... catch... to catch error
  try {
    // connect to heroku, remove localhost:port
    const response = await fetch(`/customers/search/${name}`, {
      // const response = await fetch("/todos", {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    const jsonData = await response.json();

    setCustomers(jsonData);
    displayCustomers();
  } catch (err) {
    console.log(err.message);
  }
}

// clear search and display all customers
function clearCustomerSearch() {
  document.querySelector('#customer-search').value = '';
  selectCustomers();
}

// insert a new customer
async function insertCustomer() {
  // read the todo description from input
  const firstName = document.querySelector('#customer-first-name').value;
  const lastName = document.querySelector('#customer-last-name').value;
  const dateOfBirth = document.querySelector('#customer-date-of-birth').value;
  const phoneNumber = document.querySelector('#customer-phone').value;
  const email = document.querySelector('#customer-email').value;
  const address = document.querySelector('#customer-address').value;
  
  console.log('insertCustomer called');

// new customer input validations
if (firstName === '' || lastName === '' || email === '') {
  alert('Please fill in First Name, Last Name, and Email');
  return;
}

const dateFormat = /^\d{4}-\d{2}-\d{2}$/;
const phoneFormat = /^\d{3}-\d{3}-\d{4}$/;
const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!dateFormat.test(dateOfBirth)) {
  alert('Date of Birth must be in YYYY-MM-DD format.');
  return;
}

if (!phoneFormat.test(phoneNumber)) {
  alert('Phone Number must be in XXX-XXX-XXXX format.');
  return;
}

if (!emailFormat.test(email)) {
  alert('Please enter a valid email address.');
  return;
}

  // use try... catch... to catch error
  try {
    // insert new todo to "http://localhost:3000/todos", with "POST" method
    const body = { 
      first_name: firstName,
      last_name: lastName,
      date_of_birth: dateOfBirth,
      phone_number: phoneNumber,
      email: email,
      address: address 
    };

    console.log(body);

    // connect to heroku, remove localhost:port
    const response = await fetch('/customers', {
      // const response = await fetch("/todos", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const error = await response.json();
      alert(error.message);
      return;
    }
    selectCustomers();
    loadCustomers();
    document.querySelector('#customer-first-name').value = '';
    document.querySelector('#customer-last-name').value = '';
    document.querySelector('#customer-date-of-birth').value = '';
    document.querySelector('#customer-phone').value = '';
    document.querySelector('#customer-email').value = '';
    document.querySelector('#customer-address').value = '';

    document.querySelector('#close-add-customer').click();
  } catch (err) {
    console.log(err.message);
  }
}

// update customer info
const editCustomer = (id) => {
  console.log('Edit clicked for customer: ', id);

  const customer = customers.find((customer) => customer.customer_id === id);

  document.querySelector('#edit-first-name').value = customer.first_name;
  document.querySelector('#edit-last-name').value = customer.last_name;
  
  const birthDate = customer.date_of_birth.split('T')[0];
  document.querySelector('#edit-date-of-birth').value = birthDate;

  document.querySelector('#edit-phone').value = customer.phone_number;
  document.querySelector('#edit-email').value = customer.email;
  document.querySelector('#edit-address').value = customer.address;

  document.querySelector('#save-customer-changes').addEventListener('click', function () {
      updateCustomer(id);
    });
  // console.log(description);
  // console.log(id);
};

// function to update customer info
async function updateCustomer(id) {
  console.log('Updating customer:', id);

  // read the todo description from input
  const firstName = document.querySelector('#edit-first-name').value;
  const lastName = document.querySelector('#edit-last-name').value;
  const dateOfBirth = document.querySelector('#edit-date-of-birth').value;
  const phoneNumber = document.querySelector('#edit-phone').value;
  const email = document.querySelector('#edit-email').value;
  const address = document.querySelector('#edit-address').value;
  

  // use try... catch... to catch error
  try {
    // insert new todo to "http://localhost:3000/todos", with "POST" method
    const body = { 
      first_name: firstName,
      last_name: lastName,
      date_of_birth: dateOfBirth,
      phone_number: phoneNumber,
      email: email,
      address: address 
    };

    console.log(body);

    // connect to heroku, remove localhost:port
    await fetch(`/customers/${id}`, {
      // const response = await fetch("/todos", {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    selectCustomers();
    document.querySelector('#close-edit-customer').click();
  } catch (err) {
    console.log(err.message);
  }
}

//select all accounts
async function selectAccounts() {
  // use try... catch... to catch error
  try {
    console.log('try to select accounts');
    // GET all todos from "http://localhost:3000/customers"
    const response = await fetch('http://localhost:3000/accounts', {
      // const response = await fetch("/todos", {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    // connect to heroku, remove localhost:port
    // const response = await fetch("/todos")
    const jsonData = await response.json();

    setAccounts(jsonData);
    displayAccounts();
  } catch (err) {
    console.log(err.message);
  }
}

// function to display accounts
const displayAccounts = () => {
  accounts.sort((a, b) => {
    return a.account_id - b.account_id;
  });

  const accountTable = document.querySelector('#account-table');

  let tableHTML = '';
  accounts.map((account) => {
    const openDate = new Date(account.open_date).toLocaleDateString();

    tableHTML += `
    <tr>
      <td>${account.account_id}</td>
      <td>${account.account_type}</td>
      <td>${account.balance}</td>
      <td>${openDate}</td>
      <td>${account.status}</td>
      <td>${account.branch_id}</td>
      <td>${account.customer_id}</td>
      <td>
      <button
        class="btn btn-warning"
        type="button"
        data-toggle="modal"
        data-target="#edit-account-modal"
        onclick="editAccount(${account.account_id})"
      >
        Edit
      </button>
      </td>
    </tr>`;
  });
  accountTable.innerHTML = tableHTML;
};

// update account info
const editAccount = (id) => {
  console.log('Edit clicked for account: ', id);

  const account = accounts.find((account) => account.account_id === id);
  const customer = customers.find((customer) => customer.customer_id === account.customer_id);

  if (account.account_type === 'Checking') {
    document.querySelector('#edit-checking').checked = true;
  } else {
    document.querySelector('#edit-savings').checked = true;
  }

  document.querySelector('#edit-account-balance').value = account.balance;
  
  const openDate = account.open_date.split('T')[0];
  document.querySelector('#edit-account-open-date').value = openDate;

  document.querySelector('#edit-account-status').value = account.status;
  document.querySelector('#edit-account-branch-id').value = account.branch_id;
  document.querySelector('#edit-account-customer-name').value = 
    customer.first_name + ' ' + customer.last_name;

  document.querySelector('#save-account-changes').addEventListener('click', function () {
      updateAccount(id);
    });
  // console.log(description);
};

// function to update account info
async function updateAccount(id) {
  console.log('Updating account:', id);

  // read the todo description from input
  const accountType = document.querySelector('input[name="edit-account-type"]:checked').value;
  const balance = document.querySelector('#edit-account-balance').value;
  const accountStatus = document.querySelector('#edit-account-status').value;
  const branchId = document.querySelector('#edit-account-branch-id').value;

  // use try... catch... to catch error
  try {
    // insert new todo to "http://localhost:3000/todos", with "POST" method
    const body = { 
      account_type: accountType,
      balance: balance,
      status: accountStatus,
      branch_id: branchId,
    };

    console.log(body);

    // connect to heroku, remove localhost:port
    await fetch(`/accounts/${id}`, {
      // const response = await fetch("/todos", {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    selectAccounts();
    document.querySelector('#close-edit-account').click();
  } catch (err) {
    console.log(err.message);
  }
}

// insert a new account
async function insertAccount() {
  console.log('insertAccount called');

  // read the todo description from input
  const accountTypeInput = document.querySelector('input[name="account-type"]:checked');
  const balance = document.querySelector('#account-balance').value;
  const openDate = document.querySelector('#account-open-date').value;
  const status = 'Active';
  const branchId = document.querySelector('#account-branch-id').value;
  const customerId = document.querySelector('#account-customer-id').value;
  
  // new account input validation
  if (accountTypeInput === null) {
    alert('Please select an account type.')
    return;
  }

  if (balance === '' || isNaN(balance) || Number(balance) < 0) {
    alert('Please select a valid balance.');
    return;
  }

  if (openDate === '') {
    alert('Please enter an open date.');
    return;
  }

  if (branchId === '') {
    alert('Please select a branch.');
    return;
  }

  if (customerId === '') {
    alert('Please select a customer.');
    return;
  }

  const accountType = accountTypeInput.value;

  // use try... catch... to catch error
  try {
    // insert new todo to "http://localhost:3000/todos", with "POST" method
    const body = { 
      account_type: accountType,
      balance: balance,
      open_date: openDate,
      status: status,
      branch_id: branchId,
      customer_id: customerId 
    };

    console.log(body);

    // connect to heroku, remove localhost:port
    const response = await fetch('/accounts', {
      // const response = await fetch("/todos", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const error = await response.json();
      alert(error.message);
      return;
    }
    selectAccounts();
    document.querySelector('input[name="account-type"]:checked').checked = false;
    document.querySelector('#account-balance').value = '';
    document.querySelector('#account-open-date').value = '';
    //document.querySelector('#account-status').value = '';
    document.querySelector('#account-branch-id').value = '';
    document.querySelector('#account-customer-id').value = '';

    document.querySelector('#close-add-account').click();
  } catch (err) {
    console.log(err.message);
  }
}

// function to load all branches
async function loadBranches() {
  // use try... catch... to catch error
  try {
    console.log('try to load branches');
    // GET all todos from "http://localhost:3000/customers"
    const response = await fetch('/branches', {
      // const response = await fetch("/todos", {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    // connect to heroku, remove localhost:port
    // const response = await fetch("/todos")
    const branches = await response.json();
    const branchDropdown = document.querySelector("#account-branch-id");
    const editBranchDropdown = document.querySelector("#edit-account-branch-id");

    branchDropdown.innerHTML = '<option value="">Select Branch</option>';
    editBranchDropdown.innerHTML = '<option value="">Select Branch</option>';

    branches.map((branch) => {
      const option = `
        <option value="${branch.branch_id}">
          ${branch.branch_name}
        </option>
        `;

        branchDropdown.innerHTML += option;
        editBranchDropdown.innerHTML += option;
    });

    // setAccounts(jsonData);
    // displayAccounts();
  } catch (err) {
    console.log(err.message);
  }
}

// function to load all customers
async function loadCustomers() {
  // use try... catch... to catch error
  try {
    console.log('try to load customers');
    // GET all todos from "http://localhost:3000/customers"
    const response = await fetch('/customers', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    const allCustomers = await response.json();
    const customerDropdown = document.querySelector("#account-customer-id");
    //const editCustomerDropdown = document.querySelector("#edit-account-customer-id");

    customerDropdown.innerHTML = '<option value="">Select Customer</option>';
    //editCustomerDropdown.innerHTML = '<option value="">Select Customer</option>';

    allCustomers.map((customer) => {
      customerDropdown.innerHTML += `
        <option value="${customer.customer_id}">
        ${customer.first_name} ${customer.last_name}
        </option>`;
      // const option = `
      //   <option value="${customer.customer_id}">
      //     ${customer.first_name} ${customer.last_name}
      //   </option>
      //   `;

      //   customerDropdown.innerHTML += option;
      //   editCustomerDropdown.innerHTML += option;
    });

    // setAccounts(jsonData);
    // displayAccounts();
  } catch (err) {
    console.log(err.message);
  }
}

// function to view transactions
async function viewCustomerTransactions(id, customerName) {
  // use try... catch... to catch error
  try {
    console.log('Biewing transactions for customer: ', id);
    // GET all todos from "http://localhost:3000/customers"
    const response = await fetch(`/customers/${id}/transactions`, {
      // const response = await fetch("/todos", {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    // connect to heroku, remove localhost:port
    // const response = await fetch("/todos")
    const transactions = await response.json();
    console.log('Transactions returned:', transactions);

    document.querySelector('#transaction-customer-name').innerText =
      customerName;

    const table = document.querySelector("#transaction-table");

  let tableHTML = '';

  transactions.map((transaction) => {
    const transactionDate = transaction.transaction_date ? new Date(transaction.transaction_date).toLocaleDateString() : '';
    tableHTML += `
      <tr>
        <td>${transaction.account_id}</td>
        <td>${transaction.account_type}</td>
        <td>${transaction.balance}</td>
        <td>${transaction.transaction_id || ''}</td>
        <td>${transaction.transaction_type || ''}</td>
        <td>${transaction.amount || ''}</td>
        <td>${transactionDate}</td>
        <td>${transaction.description || ''}</td>
      </tr>
    `;
  });

  table.innerHTML = tableHTML;
  } catch (err) {
    console.log(err.message);
  }
}
    

// function to select all loans
async function selectLoans() {
  // use try... catch... to catch error
  try {
    console.log('try to select loans');
    const response = await fetch('/loans', {
      // const response = await fetch("/todos", {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    // connect to heroku, remove localhost:port
    // const response = await fetch("/todos")
    const loans = await response.json();

    const table = document.querySelector("#loan-table");


  let tableHTML = '';

  loans.map((loan) => {
    const startDate = new Date(loan.start_date).toLocaleDateString();
    tableHTML += `
      <tr>
        <td>${loan.loan_id}</td>
        <td>${loan.customer_first_name} ${loan.customer_last_name}</td>
        <td>${loan.loan_type}</td>
        <td>${loan.loan_amount}</td>
        <td>${loan.interest_rate}</td>
        <td>${startDate}</td>
        <td>${loan.status}</td>
        <td>${loan.employee_first_name} ${loan.employee_last_name}</td>
        <td>${loan.branch_name}</td>
        <td>
          <button
            class="btn btn-warning"
            onclick="editLoan(${loan.loan_id}, '${loan.status}')"
          >
            Edit
          </button>
        </td>
      </tr>
    `;
  });

  table.innerHTML = tableHTML;
  } catch (err) {
    console.log(err.message);
  }
}

// update loan info
const editLoan = (id, status) => {
  console.log('Edit clicked for loan: ', id);

  document.querySelector('#edit-loan-id').value = id;
  document.querySelector('#edit-loan-status').value = status;

  $('#edit-loan-modal').modal('show');

  document.querySelector('#save-loan-changes').addEventListener('click', function () {
      updateLoan(id);
    });
};

// function to update loan info
async function updateLoan(id) {
  console.log('Updating loan:', id);

  // read the todo description from input
  const status = document.querySelector('#edit-loan-status').value;

  // use try... catch... to catch error
  try {
    // insert new todo to "http://localhost:3000/todos", with "POST" method
    const body = { 
      status: status
    };

    console.log(body);

    // connect to heroku, remove localhost:port
    await fetch(`/loans/${id}`, {
      // const response = await fetch("/todos", {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    selectLoans();
    document.querySelector('#close-edit-loan').click();
  } catch (err) {
    console.log(err.message);
  }
}

// function to load all loan dropdowns
async function loadLoanDropdowns() {
  // use try... catch... to catch error
  try {
    //customers
    console.log('try to load customers');
    const customerResponse = await fetch('/customers');
    const customers = await customerResponse.json();
    const customerDropdown = document.querySelector("#loan-customer-id");
    customerDropdown.innerHTML = '<option value="">Select Customer</option>';
  
    customers.map((customer) => {
      customerDropdown.innerHTML += `
        <option value="${customer.customer_id}">
         ${customer.first_name} ${customer.last_name}
        </option>`;
    });

    //employees
    console.log('try to load employees');
    const employeeResponse = await fetch('/employees');
    const employees = await employeeResponse.json();
    const employeeDropdown = document.querySelector("#loan-employee-id");
    employeeDropdown.innerHTML = '<option value="">Select Employee</option>';
  
    employees.map((employee) => {
      employeeDropdown.innerHTML += `
        <option value="${employee.employee_id}">
          ${employee.first_name} ${employee.last_name}
        </option>`;
    });

    // setAccounts(jsonData);
    // displayAccounts();
  } catch (err) {
    console.log(err.message);
  }
}

// insert a new loan
async function insertLoan() {
  const loanTypeInput = document.querySelector('input[name="loan-type"]:checked');
  const loanAmount = document.querySelector('#loan-amount').value;
  const interestRate = document.querySelector('#loan-interest-rate').value;
  const startDate = document.querySelector('#loan-start-date').value;
  const status = document.querySelector('#loan-status').value;
  const customerId = document.querySelector('#loan-customer-id').value;
  const employeeId = document.querySelector('#loan-employee-id').value;
  
  console.log('insertLoan called');

// new loan input validations
if (loanTypeInput === null) {
  alert('Please select a loan type.');
  return;
}

if (loanAmount === '' || 
  interestRate === '' || 
  startDate === '' || 
  status === '' || 
  customerId === '' || 
  employeeId === ''
) {
  alert('Please complete all required fields.');
  return;
}

const dateFormat = /^\d{4}-\d{2}-\d{2}$/;

if (!dateFormat.test(startDate)) {
  alert('Start Date must be in YYYY-MM-DD format.');
  return;
}

if (isNaN(loanAmount) || Number(loanAmount) <= 0) {
  alert('Please enter a valid loan amount.');
  return;
}

if (isNaN(interestRate) || Number(interestRate) < 0) {
  alert('Please enter a valid interest rate.');
  return;
}

const loanType = loanTypeInput.value;

  // use try... catch... to catch error
  try {
    // insert new todo to "http://localhost:3000/todos", with "POST" method
    const body = { 
      loan_type: loanType,
      loan_amount: loanAmount,
      interest_rate: interestRate,
      start_date: startDate,
      status: status,
      customer_id: customerId,
      employee_id: employeeId
    };

    console.log(body);

    // connect to heroku, remove localhost:port
    const response = await fetch('/loans', {
      // const response = await fetch("/todos", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const error = await response.json();
      alert(error.message);
      return;
    }

    selectLoans();
    document.querySelector('input[name="loan-type"]:checked').checked = false;
    document.querySelector('#loan-amount').value = '';
    document.querySelector('#loan-interest-rate').value = '';
    document.querySelector('#loan-start-date').value = '';
    document.querySelector('#loan-status').value = '';
    document.querySelector('#loan-customer-id').value = '';
    document.querySelector('#loan-employee-id').value = '';

    document.querySelector('#close-add-loan').click();
  } catch (err) {
    console.log(err.message);
  }
}

// function to select account summary report
async function selectAccountSummary() {
  // use try... catch... to catch error
  try {
    console.log('try to select account summary');
    // GET all todos from "http://localhost:3000/customers"
    const response = await fetch('/account-summary', {
      // const response = await fetch("/todos", {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    // connect to heroku, remove localhost:port
    // const response = await fetch("/todos")
    const accountSummary = await response.json();

    const table = document.querySelector("#account-summary-table");


  let tableHTML = '';

  accountSummary.map((summary) => {
    tableHTML += `
      <tr>
        <td>${summary.account_type}</td>
        <td>${summary.number_of_accounts}</td>
        <td>${summary.total_balance}</td>
      </tr>
    `;
  });

  table.innerHTML = tableHTML;
  } catch (err) {
    console.log(err.message);
  }
}

// function to select account summary report
async function selectCustomerAccounts() {
  // use try... catch... to catch error
  try {
    console.log('try to select customer accounts summary');
    // GET all todos from "http://localhost:3000/customers"
    const response = await fetch('/customer-accounts', {
      // const response = await fetch("/todos", {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    // connect to heroku, remove localhost:port
    // const response = await fetch("/todos")
    const customerAccounts = await response.json();

    const table = document.querySelector("#customer-account-table");


  let tableHTML = '';

  customerAccounts.map((account) => {
    tableHTML += `
      <tr>
        <td>${account.first_name} ${account.last_name}</td>
        <td>${account.account_id}</td>
        <td>${account.account_type}</td>
        <td>${account.balance}</td>
      </tr>
    `;
  });

  table.innerHTML = tableHTML;
  } catch (err) {
    console.log(err.message);
  }
}

// function to select branch and employees table
async function selectBranchEmployees() {
  // use try... catch... to catch error
  try {
    console.log('try to select branch employees');
    // GET all todos from "http://localhost:3000/customers"
    const response = await fetch('/branch-employees', {
      // const response = await fetch("/todos", {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    // connect to heroku, remove localhost:port
    // const response = await fetch("/todos")
    const branchEmployees = await response.json();

    const table = document.querySelector("#branch-employee-table");


  let tableHTML = '';

  branchEmployees.map((employee) => {
    tableHTML += `
      <tr>
        <td>${employee.branch_id}</td>
        <td>${employee.branch_name}</td>
        <td>${employee.employee_id}</td>
        <td>${employee.first_name} ${employee.last_name}</td>
        <td>${employee.job_title}</td>
      </tr>
    `;
  });

  table.innerHTML = tableHTML;
  } catch (err) {
    console.log(err.message);
  }
}