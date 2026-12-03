USE banking_system;

INSERT INTO BRANCH(branch_name, address, phone_number)
VALUES ('Alameda Branch', '1200 Park St, Alameda, CA', '510-555-7684'),
       ('Dublin Branch', '431 Dublin Blvd, Dublin, CA', '925-681-2121'),
       ('San Francisco Branch', '2026 Market St, San Francisco, CA', '415-289-5625');


INSERT INTO CUSTOMER (
    first_name,
    last_name,
    date_of_birth,
    phone_number,
    email,
    address
)
VALUES ('Michael', 'Scott', '1965-03-15', '510-523-6535', 'mscott@dundermifflin.com', '845 Oak St, Alameda, CA'),
       ('Pam', 'Beesly', '1979-03-25', '925-415-8220', 'pbeesly@dundermifflin.com', '5100 Dublin Blvd, Dublin, CA'),
       ('Jim', 'Halpert', '1978-10-01', '925-765-4264', 'jhalpert@dundermifflin.com', '5100 Dublin Blvd, Dublin, CA'),
       ('Dwight', 'Schrute', '1970-01-20', '415-315-7800', 'dschrute@dundermifflin.com', '950 Mission St, San Francisco, CA'),
       ('Angela', 'Martin', '1974-06-25', '415-789-7410', 'amartin@dundermifflin.com', '625 Valencia St, San Francisco, CA'),
       ('Kelly', 'Kapoor', '1980-02-05', '510-365-2345', 'kkapoor@dundermifflin.com', '700 Central Ave, Alameda, CA');

INSERT INTO EMPLOYEE (
    first_name,
    last_name,
    job_title,
    hire_date,
    branch_id
)
VALUES ('Stanley', 'Hudson', 'Loan Officer', '2015-06-10', 1),
       ('Phyllis', 'Vance', 'Account Manager', '2017-02-14', 1),
       ('Oscar', 'Martinez', 'Financial Analyst', '2016-09-01', 2),
       ('Kevin', 'Malone', 'Bank Teller', '2018-04-23', 2),
       ('Andy', 'Bernard', 'Branch Manager', '2014-11-05', 3);

INSERT INTO ACCOUNT (
    account_type,
    balance,
    open_date,
    status,
    branch_id,
    customer_id
)
VALUES ('Checking', 2500.00, '2021-01-15', 'Active', 1, 1),
       ('Savings', 8200.50, '2020-06-10', 'Active', 1, 2),
       ('Checking', 1642.21, '2022-03-11', 'Active', 2, 3),
       ('Savings', 12100.00, '2019-11-21', 'Active', 2, 4),
       ('Checking', 4444.44, '2023-08-14', 'Active', 3, 5),
       ('Savings', 5600.00, '2024-05-16', 'Active', 3, 1),
       ('Savings', 4250.75, '2026-11-15', 'Active', 1, 6);

INSERT INTO TRANSACTION (
    transaction_type,
    amount,
    transaction_date,
    description,
    account_id
)
VALUES ('Deposit', 1200.00, '2026-02-08', 'ATM deposit', 1),
       ('Withdrawal', 200.00, '2026-02-10', 'ATM withdrawal', 1),
       ('Deposit', 500.00, '2026-03-01', 'Transfer from Checking', 2),
       ('Withdrawal', 256.71, '2026-02-02', 'Phone bill', 3),
       ('Deposit', 2754.36, '2026-02-06', 'Direct deposit', 4),
       ('Withdrawal', 327.65, '2026-03-20', 'Online purchase', 5),
       ('Deposit', 750.00, '2026-02-22', 'For Savings', 6),
       ('Withdrawal', 80.00, '2026-02-14', 'ATM withdrawal', 6);


INSERT INTO LOAN (
    loan_type,
    loan_amount,
    interest_rate,
    start_date,
    status,
    customer_id,
    employee_id,
)
VALUES ('Auto', 24000.00, 4.65, '2024-05-23', 'Active', 1, 1),
       ('Auto', 18000.00, 4.25, '2025-06-14', 'Active', 4, 4),
       ('Personal', 5000.00, 7.25, '2026-02-01', 'Paid', 5, 5);


-- Tests --


SELECT * FROM CUSTOMER;

SELECT *
FROM CUSTOMER
WHERE last_name = 'Halpert';

SELECT CUSTOMER.first_name,
       CUSTOMER.last_name,
       ACCOUNT.account_id,
       ACCOUNT.account_type,
       ACCOUNT.balance
FROM CUSTOMER
JOIN ACCOUNT
ON CUSTOMER.customer_id = ACCOUNT.customer_id;

SELECT account_type,
       COUNT(*) AS number_of_accounts,
       SUM(balance) AS total_balance
FROM ACCOUNT
GROUP BY account_type;


SELECT *
FROM CUSTOMER
WHERE first_name = ? OR last_name = ?;

SELECT *
FROM CUSTOMER
WHERE first_name = ? AND last_name = ?;


INSERT INTO CUSTOMER (
    first_name, 
    last_name, 
    date_of_birth, 
    phone_number, 
    email, 
    address
)
VALUES (
    'Michael', 
    'Scott', 
    '1965-03-15', 
    '510-523-6535', 
    'mscott@dundermifflin.com', 
    '845 Oak St, Alameda, CA'
);   


UPDATE CUSTOMER 
SET 
    first_name = ?,
    last_name = ?,
    date_of_birth = ?,
    phone_number = ?,
    email = ?,
    address = ?
WHERE customer_id = ?`,