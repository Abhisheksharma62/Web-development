const student={
    name:"Abhishek",
    age:22,
    address:{
        city:"siwan",
        state:"Bihar",
        pincode:841241,
    },
    course:{
        title:"WebDevelopment",
        duration:"12 Months"
    }

};
console.log(student.name);
console.log(student.address.city);
console.log(student.address.state);
console.log(student.course.title);

console.log(student.address["pincode"]);
console.log(student.course["duration"]);

let propertyName = "city";
console.log(student.address[propertyName]);

student.address.city = "Chhapra";
student.address.state = "Bihar";

student.address.landmark = "Near Sagar Collge";

console.log(student.address);