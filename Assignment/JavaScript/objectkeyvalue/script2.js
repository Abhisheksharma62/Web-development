const courseFees = {
    Java: 1000,
    Python: 500,
    JavaScript: 200,
    React: 100
};
const courses = Object.keys(courseFees);

console.log( courses);

const fees = Object.values(courseFees);

console.log( fees);

console.log( fees[0]);

console.log( fees.length);

const totalFees = fees.reduce((sum, fee) => {
    return sum + fee;
}, 0);

console.log( totalFees);

const entries = Object.entries(courseFees);

for (const [course, fee] of entries) {
    console.log(course+":"+fee);
}

const averageFee = totalFees / courses.length;

console.log( averageFee);