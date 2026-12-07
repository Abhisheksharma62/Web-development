const student={
    name:"Abhishek",
    age:22,
    city:"Siwan",
    course:"Web Development",
};
const keys=Object.keys(student);
console.log(keys);

console.log(keys[0]);
console.log(keys[1]);
console.log(keys.length);

const values=Object.values(student);
console.log(values);
console.log(values[0]);
console.log(values[1]);
console.log(values.length);

const entries=Object.entries(student);
console.log(entries);

for(const[key,value] of Object.entries(student)){
    console.log(key+":"+value);
}

const student2={
    name:"Abhi",
    age:24,
    city:"Bhopal",
    course:"B.tech",
};
const key=Object.keys(student2);
console.log(key);

console.log(key[0]);
console.log(key[1]);
console.log(key.length);

const value=Object.values(student2);
console.log(value);
console.log(value[0]);
console.log(value[1]);
console.log(value.length);

const entrie=Object.entries(student2);
console.log(entries);

for(const[key,value] of Object.entries(student2)){
    console.log(key+":"+value);
}