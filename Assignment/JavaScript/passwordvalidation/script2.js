const form=document.getElementById("registration");
form.addEventListener("submit",(e)=>{
     e.preventDefault();
    if(!form.checkValidity()){
       
        console.log("Form Staisfies");
    }
    else{
         console.log("Enter Valid informataion");
    }
});