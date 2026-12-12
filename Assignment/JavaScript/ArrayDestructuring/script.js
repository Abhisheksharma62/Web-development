
const courses = ["Java", "Python", "JavaScript", "React"];

const [course1, course2, course3] = courses;

console.log("First Course:", course1);
console.log("Second Course:", course2);
console.log("Third Course:", course3);



const marks = [85, 90, 78, 95];

const [mark1, mark2, mark3] = marks;


console.log("First Mark:", mark1);
console.log("Second Mark:", mark2);
console.log("Third Mark:", mark3);



const student = ["Abhishek", 22, "Bhopal", "B.Tech CSE"];

const [name, age] = student;


console.log("Name:", name);
console.log("Age:", age);



const colors = ["Red", "Green", "Blue", "Yellow"];

const [firstColor, , thirdColor] = colors;


console.log("First Color:", firstColor);
console.log("Third Color:", thirdColor);



const studentDetails = ["Rahul", 21];

const [studentName, studentAge, city = "Bhopal"] = studentDetails;


console.log("Student Name:", studentName);
console.log("Age:", studentAge);
console.log("City:", city);



const studentMarks = [80, 75];

const [first, second, third = 0] = studentMarks;


console.log("First Mark:", first);
console.log("Second Mark:", second);
console.log("Third Mark:", third);



const values1 = [undefined];
const values2 = [null];

const [value1 = "Default Value"] = values1;
const [value2 = "Default Value"] = values2;


console.log( value1);
console.log( value2);



console.log("Courses:", course1, course2, course3);
console.log("Marks:", mark1, mark2, mark3);
console.log("Student:", name, age);
console.log("Colors:", firstColor, thirdColor);
console.log("Default City:", city);
console.log("Default Third Mark:", third);
