// Functions Assignment - Aayush Chaudhary

// Q1. Create and Call a Function
function greet() {
  let message = "Welcome to JavaScript Programming!";
  console.log("--- Function Q1 ---");
  console.log(message);
  return message;
}

// Q2. Function with Parameters
function displayName(name) {
  let message = "Hello, " + name + "! Welcome to the class.";
  console.log("--- Function Q2 ---");
  console.log(message);
  return message;
}

// Q3. Add Two Numbers Using a Function
function addNumbers(num1, num2) {
  let sum = num1 + num2;
  console.log("--- Function Q3 ---");
  console.log("Sum:", sum);
  return "Sum: " + sum;
}

// Q4. Find the Square of a Number
function findSquare(number) {
  let square = number * number;
  console.log("--- Function Q4 ---");
  console.log("Square:", square);
  return "Square: " + square;
}

// Q5. Function with Return Value
function calculateArea(length, width) {
  // return sends the calculated value back to where the function was called
  return length * width;
}

// Q6. Check Even or Odd Using a Function
function checkEvenOdd(number) {
  if (number % 2 === 0) {
    return "Even Number";
  } else {
    return "Odd Number";
  }
}

// Q7. Find the Largest of Two Numbers
function findLargest(num1, num2) {
  if (num1 > num2) {
    return "Largest Number: " + num1;
  } else if (num2 > num1) {
    return "Largest Number: " + num2;
  } else {
    return "Both numbers are equal.";
  }
}

// Q8. Calculate the Sum of Array Elements Using a Function
function calculateSum(numbersArray) {
  let sum = 0;
  for (let i = 0; i < numbersArray.length; i++) {
    sum = sum + numbersArray[i];
  }
  return sum;
}

// Q9. Create a Function to Calculate Student Grades
function calculateGrade(marks) {
  if (marks < 0 || marks > 100) {
    return "Invalid Marks";
  } else if (marks >= 90) {
    return "A+";
  } else if (marks >= 80) {
    return "A";
  } else if (marks >= 70) {
    return "B";
  } else if (marks >= 60) {
    return "C";
  } else if (marks >= 50) {
    return "D";
  } else {
    return "F";
  }
}

// Q10. Create an Arrow Function
const multiplyNumbers = (a, b) => {
  return a * b;
};

// Bonus Q11. Student Result Management System Using Functions

// 1. Get student name using prompt()
function getStudentName() {
  let name = prompt("Enter student name:", "Ram");
  if (name === null || name.trim() === "") {
    return "Ram";
  }
  return name.trim();
}

// 2. Get marks for three subjects using prompt() and Number()
function getMarks() {
  let sub1 = Number(prompt("Enter marks for Subject 1 (out of 100):", "80"));
  let sub2 = Number(prompt("Enter marks for Subject 2 (out of 100):", "75"));
  let sub3 = Number(prompt("Enter marks for Subject 3 (out of 100):", "90"));

  // Handle cancelled or invalid inputs safely
  if (isNaN(sub1) || sub1 < 0 || sub1 > 100) sub1 = 0;
  if (isNaN(sub2) || sub2 < 0 || sub2 > 100) sub2 = 0;
  if (isNaN(sub3) || sub3 < 0 || sub3 > 100) sub3 = 0;

  return [sub1, sub2, sub3];
}

// 3. Calculate total marks
function calculateTotal(m1, m2, m3) {
  return m1 + m2 + m3;
}

// 4. Calculate percentage (each subject out of 100, total 300)
function calculatePercentage(total) {
  return (total / 300) * 100;
}

// 5. calculateGrade() from Q9 is reused for the percentage grade

// 6. Check whether student passed or failed (must score >= 40 in every subject)
function checkResult(m1, m2, m3) {
  if (m1 >= 40 && m2 >= 40 && m3 >= 40) {
    return "PASS";
  } else {
    return "FAIL";
  }
}

// 7. Display all student information and final result
function displayResult() {
  let studentName = getStudentName();
  let marks = getMarks();
  let m1 = marks[0];
  let m2 = marks[1];
  let m3 = marks[2];

  let total = calculateTotal(m1, m2, m3);
  let percentage = calculatePercentage(total);
  let grade = calculateGrade(percentage);
  let result = checkResult(m1, m2, m3);

  let output =
    "Student Name: " + studentName + "\n" +
    "Subject 1: " + m1 + "\n" +
    "Subject 2: " + m2 + "\n" +
    "Subject 3: " + m3 + "\n" +
    "Total Marks: " + total + "\n" +
    "Percentage: " + percentage.toFixed(2) + "%\n" +
    "Grade: " + grade + "\n" +
    "Result: " + result;

  console.log("--- Function Bonus Q11 ---");
  console.log(output);

  document.getElementById("func-q11-output").textContent = output;
}

// Run Q1 to Q10 automatically on page load
window.addEventListener("DOMContentLoaded", function () {
  // Q1
  document.getElementById("func-q1-output").textContent = greet();

  // Q2
  document.getElementById("func-q2-output").textContent = displayName("Ram");

  // Q3
  document.getElementById("func-q3-output").textContent =
    "addNumbers(10, 20) -> " + addNumbers(10, 20);

  // Q4
  document.getElementById("func-q4-output").textContent =
    "findSquare(5) -> " + findSquare(5);

  // Q5
  let area = calculateArea(10, 5);
  console.log("--- Function Q5 ---");
  console.log("Area:", area);
  document.getElementById("func-q5-output").textContent =
    "calculateArea(10, 5) -> Area: " + area;

  // Q6
  console.log("--- Function Q6 ---");
  console.log("8 is:", checkEvenOdd(8));
  console.log("7 is:", checkEvenOdd(7));
  document.getElementById("func-q6-output").textContent =
    "checkEvenOdd(8) -> " + checkEvenOdd(8) + "\n" +
    "checkEvenOdd(7) -> " + checkEvenOdd(7);

  // Q7
  console.log("--- Function Q7 ---");
  console.log(findLargest(25, 40));
  document.getElementById("func-q7-output").textContent =
    "findLargest(25, 40) -> " + findLargest(25, 40) + "\n" +
    "findLargest(15, 15) -> " + findLargest(15, 15);

  // Q8
  let numbers = [10, 20, 30, 40, 50];
  let totalSum = calculateSum(numbers);
  console.log("--- Function Q8 ---");
  console.log("Total Sum:", totalSum);
  document.getElementById("func-q8-output").textContent =
    "Numbers: [10, 20, 30, 40, 50]\nTotal Sum: " + totalSum;

  // Q9
  let grade85 = calculateGrade(85);
  console.log("--- Function Q9 ---");
  console.log("Student Grade (85):", grade85);
  document.getElementById("func-q9-output").textContent =
    "calculateGrade(85) -> Student Grade: " + grade85 + "\n" +
    "calculateGrade(95) -> Student Grade: " + calculateGrade(95) + "\n" +
    "calculateGrade(42) -> Student Grade: " + calculateGrade(42) + "\n" +
    "calculateGrade(105) -> Student Grade: " + calculateGrade(105);

  // Q10
  let product = multiplyNumbers(5, 4);
  console.log("--- Function Q10 ---");
  console.log("Multiplication:", product);
  document.getElementById("func-q10-output").textContent =
    "multiplyNumbers(5, 4) -> Multiplication: " + product;
});
