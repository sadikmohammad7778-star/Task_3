//  1. USER INPUT
let name = prompt("Enter your Name:");
let age = prompt("Enter your Age:");
let salary = prompt("Enter your Monthly Salary:");
let loanAmount = prompt("Enter Loan Amount:");

//  TYPE CHECK (Before Conversion)
console.log(typeof age);
console.log(typeof salary);
console.log(typeof loanAmount);

//  TYPE CONVERSION
age = Number(age);
salary = Number(salary);
loanAmount = Number(loanAmount);

//  TYPE CHECK (After Conversion)
console.log(typeof age);
console.log(typeof salary);
console.log(typeof loanAmount);


//  2. ELIGIBILITY CHECK
if (age >= 21 && age <= 60 && salary >= 25000) {
    console.log("Eligible For Loan");
} else {
    console.log("Not Eligible for Loan");
}


//  3. EMI CALCULATION 
let emi = loanAmount;
emi /= 12;

console.log("EMI:", emi);


//  4. LOAN CATEGORY
if (loanAmount > 500000) {
    console.log("Loan Category: High Loan");
} else if (loanAmount > 200000) {
    console.log("Loan Category: Medium Loan");
} else {
    console.log("Loan Category: Low Loan");
}


//  5. RISK LEVEL 
let risk = (salary > 50000) ? "Low Risk" : "High Risk";
console.log("Risk Level:", risk);


 // 6. CUSTOMER TYPE 
switch (true) {
    case (emi > 40000):
        console.log("Customer Type: Premium Customer");
        break;

    case (emi > 20000):
        console.log("Customer Type: Standard Customer");
        break;

    default:
        console.log("Customer Type: Basic Customer");
}