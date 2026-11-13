
function calculateResult(marks) {

    if (marks < 0 || marks > 100) {
        throw new Error("Invalid marks! Marks must be between 0 and 100.");
    }

    if (marks >= 40) {
        return "Pass";
    } else {
        return "Fail";
    }
}


let testMarks = [85, 35, 40, 120, -10];

for (let marks of testMarks) {

    try {
        let result = calculateResult(marks);
        console.log("Marks:", marks, "Result:", result);

    } catch (error) {
        console.log("Marks:", marks);
        console.error("Error:", error.message);

    } finally {
        console.log("Marks checking completed.");
        console.log("-------------------------");
    }
}
