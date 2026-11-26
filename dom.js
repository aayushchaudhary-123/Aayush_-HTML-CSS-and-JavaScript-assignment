// DOM Manipulation Assignment - Aayush Chaudhary

// Q1. Change Text Using JavaScript
function changeHeadingText() {
  let heading = document.getElementById("dom-q1-heading");
  heading.textContent = "Welcome to JavaScript DOM!";
}

// Q2. Change Background Color
function changeBgColor(colorName) {
  let paragraph = document.getElementById("dom-q2-para");
  paragraph.style.backgroundColor = colorName;
  paragraph.style.color = "white";
}

// Q3. Show and Hide Password
function togglePassword() {
  let passwordField = document.getElementById("dom-q3-password");
  let toggleButton = document.getElementById("dom-q3-btn");

  if (passwordField.type === "password") {
    passwordField.type = "text";
    toggleButton.textContent = "Hide Password";
  } else {
    passwordField.type = "password";
    toggleButton.textContent = "Show Password";
  }
}

// Q4. Display User Input
function displayStudentGreeting() {
  let nameInput = document.getElementById("dom-q4-name");
  let resultPara = document.getElementById("dom-q4-result");
  let studentName = nameInput.value.trim();

  if (studentName === "") {
    resultPara.textContent = "Please enter a student name.";
    resultPara.className = "message-text error-msg";
  } else {
    resultPara.textContent = "Hello, " + studentName + "! Welcome to the class.";
    resultPara.className = "message-text success-msg";
  }
}

// Q5. Simple Counter Application
let count = 0;

function incrementCount() {
  count = count + 1;
  document.getElementById("dom-q5-count").textContent = count;
}

function decrementCount() {
  count = count - 1;
  document.getElementById("dom-q5-count").textContent = count;
}

function resetCount() {
  count = 0;
  document.getElementById("dom-q5-count").textContent = count;
}

// Q6. Change Image Using DOM
function changeAnimalImage() {
  let img = document.getElementById("myImage");

  if (img.getAttribute("src") === "cat.svg") {
    img.src = "dog.svg";
    img.alt = "Dog";
  } else {
    img.src = "cat.svg";
    img.alt = "Cat";
  }
}

// Q7. Add New Items to a List
function addListItem() {
  let itemInput = document.getElementById("dom-q7-input");
  let itemList = document.getElementById("dom-q7-list");
  let msg = document.getElementById("dom-q7-msg");
  let itemText = itemInput.value.trim();

  if (itemText === "") {
    msg.textContent = "Please enter an item name first.";
    return;
  }

  msg.textContent = "";
  let newLi = document.createElement("li");
  newLi.textContent = itemText;
  itemList.appendChild(newLi);

  // Clear the input field after adding
  itemInput.value = "";
}

// Q8. Remove an Element from a List
function removeLastStudent() {
  let studentList = document.getElementById("dom-q8-list");
  let msg = document.getElementById("dom-q8-msg");
  let lastStudent = studentList.lastElementChild;

  if (lastStudent !== null) {
    lastStudent.remove();
    if (studentList.lastElementChild === null) {
      msg.textContent = "All students removed. The list is now empty.";
      msg.className = "message-text error-msg";
    } else {
      msg.textContent = "";
    }
  } else {
    msg.textContent = "The list is already empty. No student to remove.";
    msg.className = "message-text error-msg";
  }
}

// Q9. Simple Form Validation Using DOM
function validateRegistrationForm(event) {
  event.preventDefault();

  let name = document.getElementById("dom-q9-name").value.trim();
  let email = document.getElementById("dom-q9-email").value.trim();
  let password = document.getElementById("dom-q9-password").value.trim();
  let msg = document.getElementById("dom-q9-msg");

  if (name === "" || email === "" || password === "") {
    msg.textContent = "Error: All fields must be filled.";
    msg.className = "message-text error-msg";
  } else if (name.length < 3) {
    msg.textContent = "Error: Name must contain at least 3 characters.";
    msg.className = "message-text error-msg";
  } else if (!email.includes("@")) {
    msg.textContent = "Error: Email must contain '@'.";
    msg.className = "message-text error-msg";
  } else if (password.length < 6) {
    msg.textContent = "Error: Password must contain at least 6 characters.";
    msg.className = "message-text error-msg";
  } else {
    msg.textContent = "Registration Successful!";
    msg.className = "message-text success-msg";
  }
}

// Q10. Change CSS Class Using DOM
function applyCustomStyling() {
  let heading = document.getElementById("dom-q10-heading");
  let paragraph = document.getElementById("dom-q10-para");

  heading.classList.add("dom-blue-heading");
  paragraph.classList.add("dom-styled-para");
}

// Bonus Q11. Student Management System Using JavaScript DOM
function addStudentRecord() {
  let name = document.getElementById("stu-name").value.trim();
  let roll = document.getElementById("stu-roll").value.trim();
  let section = document.getElementById("stu-section").value.trim();
  let ageText = document.getElementById("stu-age").value.trim();
  let address = document.getElementById("stu-address").value.trim();
  let phone = document.getElementById("stu-phone").value.trim();
  let msg = document.getElementById("stu-msg");

  // 1. Check whether all input fields are filled
  if (name === "" || roll === "" || section === "" || ageText === "" || address === "" || phone === "") {
    msg.textContent = "Please fill in all student fields.";
    msg.className = "message-text error-msg";
    return;
  }

  // 2. Validate roll number is not empty (already checked above, kept explicit)
  if (roll === "") {
    msg.textContent = "Roll number cannot be empty.";
    msg.className = "message-text error-msg";
    return;
  }

  // 3. Validate that age is greater than 0
  let age = Number(ageText);
  if (isNaN(age) || age <= 0) {
    msg.textContent = "Age must be a number greater than 0.";
    msg.className = "message-text error-msg";
    return;
  }

  // 4. Create table row and cells dynamically
  let tableBody = document.getElementById("student-table-body");
  let row = document.createElement("tr");

  let rollCell = document.createElement("td");
  rollCell.textContent = roll;

  let nameCell = document.createElement("td");
  nameCell.textContent = name;

  let sectionCell = document.createElement("td");
  sectionCell.textContent = section;

  let ageCell = document.createElement("td");
  ageCell.textContent = age;

  let contactCell = document.createElement("td");
  contactCell.textContent = address + " | " + phone;

  let actionCell = document.createElement("td");
  let deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Delete";
  deleteButton.className = "btn btn-danger";

  // Remove the corresponding row when Delete is clicked
  deleteButton.onclick = function () {
    row.remove();
  };

  actionCell.appendChild(deleteButton);

  // Append all cells to the row, and row to table body
  row.appendChild(rollCell);
  row.appendChild(nameCell);
  row.appendChild(sectionCell);
  row.appendChild(ageCell);
  row.appendChild(contactCell);
  row.appendChild(actionCell);

  tableBody.appendChild(row);

  // Clear inputs and show success message
  clearStudentFieldsOnly();
  msg.textContent = "Student added successfully!";
  msg.className = "message-text success-msg";
}

function clearStudentFieldsOnly() {
  document.getElementById("stu-name").value = "";
  document.getElementById("stu-roll").value = "";
  document.getElementById("stu-section").value = "";
  document.getElementById("stu-age").value = "";
  document.getElementById("stu-address").value = "";
  document.getElementById("stu-phone").value = "";
}

function clearStudentForm() {
  clearStudentFieldsOnly();
  let msg = document.getElementById("stu-msg");
  msg.textContent = "";
}
