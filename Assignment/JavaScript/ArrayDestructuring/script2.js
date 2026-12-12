

const students = [
    "Abhishek",
    "Aman",
    "Dheeraj",
    "Nishant",
    "Sachin"
];


const [classRepresentative, ...otherStudents] = students;

console.log("Class Representative:", classRepresentative);
console.log("Other Students:", otherStudents);




const scores = [85, 90, 78, 95, 88];

const [score1, score2, ...remainingScores] = scores;

console.log("First Score:", score1);
console.log("Second Score:", score2);
console.log("Remaining Scores:", remainingScores);




let student1Score = 75;
let student2Score = 90;

console.log("Before Swapping:");
console.log("Student 1 Score:", student1Score);
console.log("Student 2 Score:", student2Score);


[student1Score, student2Score] = [student2Score, student1Score];

console.log("After Swapping:");
console.log("Student 1 Score:", student1Score);
console.log("Student 2 Score:", student2Score);



const marks = [80, 85];

const [firstMark, secondMark, thirdMark = 0] = marks;

console.log("First Mark:", firstMark);
console.log("Second Mark:", secondMark);
console.log("Third Mark:", thirdMark);
