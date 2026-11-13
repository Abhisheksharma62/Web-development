const jsondata={
name:"Abhishek",
age:22,
course:"WebDevelopment",
};
const dataReadyTostore=JSON.stringify(jsondata); 
localStorage.setItem("mynewData",dataReadyTostore);
localStorage.setItem("myName","Abhishek");
localStorage.setItem("Your Name","Aman");

const getLSData=localStorage.getItem("myName");

 document.querySelector("body").append(document.createElement("div").innerText=getLSData);