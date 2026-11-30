const institute={
    name:"Sagar institute",
    campus:{
        location:{
            city:"Bhopal",
            state:"MP",
        }
    }
}

console.log(institute.name);
console.log(institute.campus.location.city);
console.log(institute.campus.location.state);

console.log(institute["campus"]["location"]["city"]);
console.log(institute["campus"]["location"]["state"]);

let propertyName = "city";
console.log(institute.campus.location[propertyName]);

institute.campus.location.city = "Indore";

institute.campus.location.pincode = 839374;

console.log(institute.campus.location);

console.log(institute.campus.location.landmark?.name);

console.log(institute.hostel?.name);

console.log(institute);