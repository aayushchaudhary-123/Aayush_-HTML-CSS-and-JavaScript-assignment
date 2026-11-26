// Object Manipulation Assignment - Aayush Chaudhary

// Helper function to turn an object's properties into readable text
function formatObject(obj) {
  let text = "";
  for (let key in obj) {
    text += key + ": " + obj[key] + "\n";
  }
  return text;
}

// Q1. Create and Display an Object
function runObjectQ1() {
  let student = {
    name: "Ram",
    age: 20,
    section: "A",
    course: "JavaScript"
  };

  console.log("--- Object Q1 ---");
  console.log("Name:", student.name);
  console.log("Age:", student.age);
  console.log("Section:", student.section);
  console.log("Course:", student.course);

  let output =
    "Name: " + student.name + "\n" +
    "Age: " + student.age + "\n" +
    "Section: " + student.section + "\n" +
    "Course: " + student.course;

  document.getElementById("object-q1-output").textContent = output;
}

// Q2. Access Object Properties
function runObjectQ2() {
  let employee = {
    name: "John",
    age: 25,
    salary: 30000,
    department: "IT"
  };

  console.log("--- Object Q2 ---");
  console.log("Employee Name:", employee.name);
  console.log("Employee Salary:", employee.salary);

  document.getElementById("object-q2-output").textContent =
    "Employee Name: " + employee.name + "\nEmployee Salary: " + employee.salary;
}

// Q3. Add New Properties to an Object
function runObjectQ3() {
  let book = {
    title: "JavaScript Basics",
    author: "David",
    price: 500
  };

  // Add new properties using dot notation
  book.publisher = "ABC Publication";
  book.pages = 250;

  console.log("--- Object Q3 ---");
  console.log("Complete Book Object:", book);

  document.getElementById("object-q3-output").textContent =
    "Complete Book Object:\n" + formatObject(book);
}

// Q4. Update Object Properties
function runObjectQ4() {
  let mobile = {
    brand: "Samsung",
    model: "Galaxy A15",
    price: 25000,
    color: "Black"
  };

  // Update existing properties
  mobile.price = 30000;
  mobile.color = "Blue";

  console.log("--- Object Q4 ---");
  console.log("Updated Mobile Object:", mobile);

  document.getElementById("object-q4-output").textContent =
    "Updated Mobile Object:\n" + formatObject(mobile);
}

// Q5. Delete a Property from an Object
function runObjectQ5() {
  let car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2022,
    color: "White"
  };

  // Delete the color property
  delete car.color;

  console.log("--- Object Q5 ---");
  console.log("Updated Car Object after delete:", car);

  document.getElementById("object-q5-output").textContent =
    "Updated Car Object (after deleting color):\n" + formatObject(car);
}

// Q6. Check Whether a Property Exists
function runObjectQ6() {
  let user = {
    username: "admin",
    email: "admin@gmail.com",
    password: "12345"
  };

  let message = "";
  if ("email" in user) {
    message = "Email property exists";
  } else {
    message = "Email property does not exist";
  }

  console.log("--- Object Q6 ---");
  console.log(message);

  document.getElementById("object-q6-output").textContent = message;
}

// Q7. Loop Through an Object
function runObjectQ7() {
  let product = {
    name: "Laptop",
    brand: "Dell",
    price: 80000,
    quantity: 5
  };

  let output = "";
  console.log("--- Object Q7 ---");
  for (let key in product) {
    console.log(key + ": " + product[key]);
    output += key + ": " + product[key] + "\n";
  }

  document.getElementById("object-q7-output").textContent = output.trim();
}

// Q8. Calculate Total Price of Products
function runObjectQ8() {
  let shoppingCart = {
    laptop: 80000,
    mouse: 1500,
    keyboard: 2500,
    headphones: 3000
  };

  let total = 0;
  for (let item in shoppingCart) {
    total = total + shoppingCart[item];
  }

  console.log("--- Object Q8 ---");
  console.log("Total Price:", total);

  document.getElementById("object-q8-output").textContent =
    formatObject(shoppingCart) + "Total Price: " + total;
}

// Q9. Update Object Property Using User Input
let studentQ9 = {
  name: "Ram",
  age: 20,
  section: "A",
  address: "Kathmandu"
};

function runObjectQ9() {
  let newAddress = prompt("Enter a new address for Ram:", studentQ9.address);

  if (newAddress !== null && newAddress.trim() !== "") {
    studentQ9.address = newAddress.trim();
  }

  console.log("--- Object Q9 ---");
  console.log("Updated Student:", studentQ9);

  document.getElementById("object-q9-output").textContent =
    "Updated Student Object:\n" + formatObject(studentQ9);
}

// Q10. Find a Specific Value in an Object
function runObjectQ10() {
  let student = {
    name: "Hari",
    age: 21,
    section: "B",
    marks: 85
  };

  let result = "";
  if (student.marks >= 40) {
    result = "Student Passed";
  } else {
    result = "Student Failed";
  }

  console.log("--- Object Q10 ---");
  console.log("Student Marks:", student.marks, "->", result);

  document.getElementById("object-q10-output").textContent =
    "Name: " + student.name + "\nMarks: " + student.marks + "\nResult: " + result;
}

// Bonus Q11. Student Management System Using Objects
function runObjectQ11() {
  let student = {
    name: "Ram",
    rollNumber: 101,
    section: "A",
    age: 20,
    marks: 75,
    address: "Kathmandu"
  };

  let output = "";
  console.log("--- Object Bonus Q11 ---");

  // 1. Display all student details
  console.log("1. Initial Student Details:", student);
  output += "1. Initial Student Details:\n" + formatObject(student) + "\n";

  // 2. Ask the user to enter a new phone number and add it
  let phoneInput = prompt("Enter student's phone number:", "9800000000");
  if (phoneInput !== null && phoneInput.trim() !== "") {
    student.phone = phoneInput.trim();
  } else {
    student.phone = "9800000000";
  }
  output += "2. Added phone: " + student.phone + "\n";

  // 3. Update the student's address using prompt()
  let addressInput = prompt("Enter updated address:", student.address);
  if (addressInput !== null && addressInput.trim() !== "") {
    student.address = addressInput.trim();
  }
  output += "3. Updated address: " + student.address + "\n";

  // 4. Update the student's marks
  student.marks = 82;
  output += "4. Updated marks to: " + student.marks + "\n";

  // 5. Check whether the student has passed or failed (pass mark is 40)
  let status = "";
  if (student.marks >= 40) {
    status = "Passed";
  } else {
    status = "Failed";
  }
  output += "5. Pass/Fail Check: " + status + "\n";

  // 6. Add a new property called college
  student.college = "ABC IT College";
  output += "6. Added college: " + student.college + "\n";

  // 7. Delete the student's age property
  delete student.age;
  output += "7. Deleted age property.\n";

  // 8. Check whether the object contains rollNumber
  let hasRoll = "rollNumber" in student;
  output += "8. Contains rollNumber property? " + (hasRoll ? "Yes" : "No") + "\n\n";

  // 9. Display all property names and values using for...in loop
  output += "9. All Properties (for...in loop):\n";
  for (let key in student) {
    console.log(key + ": " + student[key]);
    output += "   " + key + ": " + student[key] + "\n";
  }

  // 10. Display the final updated student object
  console.log("10. Final Updated Student Object:", student);
  output += "\n10. Final Updated Object logged to Console.";

  document.getElementById("object-q11-output").textContent = output;
}

// Run automatic questions when page loads
window.addEventListener("DOMContentLoaded", function () {
  runObjectQ1();
  runObjectQ2();
  runObjectQ3();
  runObjectQ4();
  runObjectQ5();
  runObjectQ6();
  runObjectQ7();
  runObjectQ8();
  runObjectQ10();
});
