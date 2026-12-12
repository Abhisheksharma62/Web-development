

const course = {
    title: "Java Full Stack Development",
    duration: "6 months",
    fee: 15000,
    instructor: {
        name: "Rahul Sharma",
        experience: "5 years"
    }
};


function displayCourse({ title, fee, duration = "3 months" }) {
    console.log("Course Title:", title);
    console.log("Duration:", duration);
    console.log("Fee:", fee);
}


function displayInstructor({ instructor: { name, experience } }) {
    console.log("Instructor Name:", name);
    console.log("Experience:", experience);
}


const { title: courseName } = course;

console.log("Renamed Course Title:", courseName);


function showCourse({ title = "Untitled Course" } = {}) {
    console.log("Course Name:", title);
}


displayCourse(course);


displayInstructor(course);


const course2 = {
    title: "Web Development",
    fee: 10000,
    instructor: {
        name: "Amit Kumar",
        experience: "3 years"
    }
};


displayCourse(course2);
displayInstructor(course2);


showCourse();


showCourse({});


showCourse({ title: "Python Programming" });
