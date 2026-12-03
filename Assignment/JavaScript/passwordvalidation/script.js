const email=document.getElementById("email");
function checkEmail(){
if(email.checkValidity()){
    console.log("Email format is correct");
}
else{
    console.log("Email format is not correct");
}
}


function checkPassword(){
    const pass=document.getElementById("password").value;
    if(pass.length >=8 && pass.length <=20){
        console.log("Password length valid");
    }
    else{
       console.log("Password length is not valid"); 
    }
}
const form=document.getElementById("registration");
form.addEventListener("submit",function(event){
    event.preventDefault();
    console.log("Form Submitted");
})