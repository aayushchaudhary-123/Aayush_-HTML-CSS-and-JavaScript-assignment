// Array Manipulation Assignment - Aayush Chaudhary

// Q1. Create and Display an Array
function runArrayQ1() {
  let students = ["Ram", "Sita", "Hari", "Gita", "Aayush"];
  let outputText = "Student Names:\n";

  console.log("--- Array Q1 ---");
  for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
    outputText += (i + 1) + ". " + students[i] + "\n";
  }

  document.getElementById("array-q1-output").textContent = outputText;
}

// Q2. Add Elements to an Array (uses prompt and push)
let fruitsQ2 = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

function runArrayQ2() {
  let newFruit = prompt("Enter a new fruit name:");

  if (newFruit !== null && newFruit.trim() !== "") {
    fruitsQ2.push(newFruit.trim());
    console.log("--- Array Q2 ---");
    console.log("Updated Fruits:", fruitsQ2);

    document.getElementById("array-q2-output").textContent =
      "Added Fruit: " + newFruit.trim() + "\nUpdated Array: [" + fruitsQ2.join(", ") + "]";
  } else {
    document.getElementById("array-q2-output").textContent =
      "No fruit was added.\nCurrent Array: [" + fruitsQ2.join(", ") + "]";
  }
}

// Q3. Remove the Last Element (uses pop)
function runArrayQ3() {
  let numbers = [10, 20, 30, 40, 50, 60];
  let originalCopy = numbers.join(", ");

  let removedNumber = numbers.pop();

  console.log("--- Array Q3 ---");
  console.log("Updated Array after pop():", numbers);

  document.getElementById("array-q3-output").textContent =
    "Original Array: [" + originalCopy + "]\n" +
    "Removed Last Element: " + removedNumber + "\n" +
    "Updated Array: [" + numbers.join(", ") + "]";
}

// Q4. Remove the First Element (uses shift)
function runArrayQ4() {
  let cities = ["Kathmandu", "Pokhara", "Lalitpur", "Biratnagar", "Butwal"];
  let originalCities = cities.join(", ");

  let removedCity = cities.shift();

  console.log("--- Array Q4 ---");
  console.log("Remaining Cities after shift():", cities);

  document.getElementById("array-q4-output").textContent =
    "Original Cities: [" + originalCities + "]\n" +
    "Removed First City: " + removedCity + "\n" +
    "Remaining Cities: [" + cities.join(", ") + "]";
}

// Q5. Add an Element at the Beginning (uses unshift)
function runArrayQ5() {
  let languages = ["Python", "Java", "C++", "PHP"];
  let originalLanguages = languages.join(", ");

  languages.unshift("JavaScript");

  console.log("--- Array Q5 ---");
  console.log("Updated Languages after unshift():", languages);

  document.getElementById("array-q5-output").textContent =
    "Original Languages: [" + originalLanguages + "]\n" +
    "Updated Array: [" + languages.join(", ") + "]";
}

// Q6. Search for an Element (uses prompt and includes)
function runArrayQ6() {
  let studentNames = ["Ram", "Sita", "Hari", "Gita", "Aayush", "Nabin", "Puja", "Rohan"];
  let searchName = prompt("Enter a student name to search:");

  if (searchName === null || searchName.trim() === "") {
    document.getElementById("array-q6-output").textContent =
      "Search cancelled. Please enter a student name.";
    return;
  }

  let trimmedName = searchName.trim();
  let resultMessage = "";

  // Check if the entered name exists in the array
  if (studentNames.includes(trimmedName)) {
    resultMessage = "Student Found";
  } else {
    resultMessage = "Student Not Found";
  }

  console.log("--- Array Q6 ---");
  console.log("Searched:", trimmedName, "->", resultMessage);

  document.getElementById("array-q6-output").textContent =
    "Searched Name: " + trimmedName + "\nResult: " + resultMessage;
}

// Q7. Find the Sum of Array Elements
function runArrayQ7() {
  let numbers = [10, 20, 30, 40, 50];
  let sum = 0;

  for (let i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];
  }

  console.log("--- Array Q7 ---");
  console.log("Total Sum:", sum);

  document.getElementById("array-q7-output").textContent =
    "Numbers: [" + numbers.join(", ") + "]\nTotal Sum: " + sum;
}

// Q8. Find the Largest Number
function runArrayQ8() {
  let numbers = [12, 45, 7, 89, 23, 56, 10];
  let largest = numbers[0];

  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
      largest = numbers[i];
    }
  }

  console.log("--- Array Q8 ---");
  console.log("Largest Number:", largest);

  document.getElementById("array-q8-output").textContent =
    "Numbers: [" + numbers.join(", ") + "]\nLargest Number: " + largest;
}

// Q9. Update an Array Element
function runArrayQ9() {
  let subjects = ["HTML", "CSS", "Python", "Database", "Networking"];
  let originalSubjects = subjects.join(", ");

  // Index 2 is the third element because indexing starts from 0
  subjects[2] = "JavaScript";

  console.log("--- Array Q9 ---");
  console.log("Updated Subjects:", subjects);

  document.getElementById("array-q9-output").textContent =
    "Original Subjects: [" + originalSubjects + "]\n" +
    "Updated Subjects: [" + subjects.join(", ") + "]";
}

// Q10. Reverse an Array
function runArrayQ10() {
  let numbers = [10, 20, 30, 40, 50];

  // Method 1: Using a for loop (challenge)
  let reversedUsingLoop = [];
  for (let i = numbers.length - 1; i >= 0; i--) {
    reversedUsingLoop.push(numbers[i]);
  }

  // Method 2: Using the built-in reverse() method
  let reversedUsingMethod = numbers.reverse();

  console.log("--- Array Q10 ---");
  console.log("Reversed Array (reverse()):", reversedUsingMethod);
  console.log("Reversed Array (loop):", reversedUsingLoop);

  document.getElementById("array-q10-output").textContent =
    "Original Array: [10, 20, 30, 40, 50]\n" +
    "Reversed using reverse(): [" + reversedUsingMethod.join(", ") + "]\n" +
    "Reversed using for loop: [" + reversedUsingLoop.join(", ") + "]";
}

// Bonus Q11. Student Marks Management System
function runArrayQ11() {
  let marks = [75, 45, 90, 32, 60];
  let output = "";

  console.log("--- Array Bonus Q11 ---");

  // 1. Display all student marks
  output += "1. Initial Marks:\n";
  for (let i = 0; i < marks.length; i++) {
    console.log("Student " + (i + 1) + " Mark:", marks[i]);
    output += "   Student " + (i + 1) + ": " + marks[i] + "\n";
  }

  // 2. Add a new student's mark to the array
  marks.push(85);
  console.log("2. After adding mark 85:", marks);
  output += "2. After push(85): [" + marks.join(", ") + "]\n";

  // 3. Remove the last student's mark
  let removedMark = marks.pop();
  console.log("3. After removing last mark (" + removedMark + "):", marks);
  output += "3. After pop() (removed " + removedMark + "): [" + marks.join(", ") + "]\n";

  // 4. Calculate and display the total marks
  let total = 0;
  for (let i = 0; i < marks.length; i++) {
    total = total + marks[i];
  }
  console.log("4. Total Marks:", total);
  output += "4. Total Marks: " + total + "\n";

  // 5. Calculate and display the average marks
  let average = total / marks.length;
  console.log("5. Average Marks:", average);
  output += "5. Average Marks: " + average.toFixed(2) + "\n";

  // 6. Find and display the highest mark
  let highest = marks[0];
  for (let i = 1; i < marks.length; i++) {
    if (marks[i] > highest) {
      highest = marks[i];
    }
  }
  console.log("6. Highest Mark:", highest);
  output += "6. Highest Mark: " + highest + "\n";

  // 7. Find and display the lowest mark
  let lowest = marks[0];
  for (let i = 1; i < marks.length; i++) {
    if (marks[i] < lowest) {
      lowest = marks[i];
    }
  }
  console.log("7. Lowest Mark:", lowest);
  output += "7. Lowest Mark: " + lowest + "\n";

  // 8. Count how many students passed (marks >= 40)
  let passedCount = 0;
  for (let i = 0; i < marks.length; i++) {
    if (marks[i] >= 40) {
      passedCount++;
    }
  }
  console.log("8. Passed Students Count:", passedCount);
  output += "8. Passed Students Count (>= 40): " + passedCount + "\n";

  // 9. Display all students who passed
  let passedList = [];
  for (let i = 0; i < marks.length; i++) {
    if (marks[i] >= 40) {
      passedList.push(marks[i]);
    }
  }
  console.log("9. Marks of Passed Students:", passedList);
  output += "9. Passed Student Marks: [" + passedList.join(", ") + "]\n";

  // 10. Display the updated array
  console.log("10. Updated Array:", marks);
  output += "10. Final Updated Array: [" + marks.join(", ") + "]";

  document.getElementById("array-q11-output").textContent = output;
}

// Run automatic questions when the page finishes loading
window.addEventListener("DOMContentLoaded", function () {
  runArrayQ1();
  runArrayQ3();
  runArrayQ4();
  runArrayQ5();
  runArrayQ7();
  runArrayQ8();
  runArrayQ9();
  runArrayQ10();
  runArrayQ11();
});
