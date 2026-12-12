
const student = {
    name: "Abhishek",
    age: 22,
    city: "Bhopal",
    course: "Web Development",
    email: undefined,
    phone: null,

    address: {
        city: "Bhopal",
        state: "Madhya Pradesh"
    }
};


const { name, age, city, course } = student;

console.log("Multiple Properties:");
console.log(name, age, city, course);


const { name: sName, course: sCourse } = student;


console.log(sName, sCourse);


const { name: studentName } = student;

console.log("\nRenamed Property:");
console.log(studentName);


const {
    email = "Not Provided",
    city: studentCity = "Bhopal"
} = student;


console.log("Email:", email);
console.log("City:", studentCity);


const { email: studentEmail = "No Email" } = student;
const { phone = "No Phone" } = student;


console.log("Email:", studentEmail);
console.log("Phone:", phone);


const {
    address: {
        city: addressCity,
        state
    }
} = student;


console.log("Address City:", addressCity);
console.log("State:", state);


console.log("Name:", studentName);
console.log("Age:", age);
console.log("City:", studentCity);
console.log("Course:", sCourse);
console.log("Email:", email);
console.log("Address City:", addressCity);
console.log("State:", state);
