// Array of 5 student objects
const students = [
  {
    id: 1,
    name: "Alice Johnson",
    age: 20,
    grades: [85, 92, 78]
  },
  {
    id: 2,
    name: "Brian Smith",
    age: 22,
    grades: [60, 65, 70]
  },
  {
    id: 3,
    name: "Cynthia Brown",
    age: 19,
    grades: [45, 55, 58]
  },
  {
    id: 4,
    name: "Daniel Williams",
    age: 21,
    grades: [90, 88, 94]
  },
  {
    id: 5,
    name: "Ella Thompson",
    age: 23,
    grades: [72, 68, 75]
  }
];

console.log("Students:", students);

// Function to calculate average of grades
function calculateAverage(grades) {
  const sum = grades.reduce((total, grade) => total + grade, 0);
  const average = sum / grades.length;
  return Number(average.toFixed(2));
}

// Add average property to each student using map()
const studentsWithAverage = students.map(student => {
  return {
    ...student,
    average: calculateAverage(student.grades)
  };
});

console.log("Students with Average:", studentsWithAverage);

// Function to get students with average >= 60
function getPassingStudents(students) {
  return students.filter(student => student.average >= 60);
}

const passingStudents = getPassingStudents(studentsWithAverage);
console.log("Passing Students:", passingStudents);

// Function to calculate class average
function calculateClassAverage(students) {
  const totalAverage = students.reduce((sum, student) => {
    return sum + student.average;
  }, 0);

  const classAverage = totalAverage / students.length;
  return Number(classAverage.toFixed(2));
}

const classAvg = calculateClassAverage(studentsWithAverage);
console.log("Class Average:", classAvg);


// Function to find a student by id
function findStudentById(students, id) {
  const student = students.find(student => student.id === id);
  return student || null;
}

// Test findStudentById
console.log("Student with ID 4:", findStudentById(studentsWithAverage, 4));
console.log("Student with ID 10:", findStudentById(studentsWithAverage, 10));
