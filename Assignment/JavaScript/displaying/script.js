 function validateName(){
    const input=document.getElementById("name");
    const  nameError=document.getElementById("nameError");
    if(input.value.trim()===""){
      nameError.textContent="Please Enter Your Name.";
    }
    else{
      nameError.textContent="";
    }
 }
 const userName=document.getElementById("userName");
 const userError=document.getElementById("userError");
 userName.addEventListener("input",function(){
   if(userName.value.trim()===""){
      userError.textContent="username cannot be empty.";
   }
   else{
      userError.textContent="";
   }
 });
 const email=document.getElementById("email");
 const emailError=document.getElementById("emailError");
 email.addEventListener("input",function(){
   if(email.validity.typeMismatch){
      emailError.textContent="Please enter a valid email address";

   }
   else{
      emailError.textContent="";
   }
 });