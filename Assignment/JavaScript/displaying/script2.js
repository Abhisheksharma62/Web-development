  function validateEmail() {

            const email = document.getElementById("email");
            const error = document.getElementById("error");

            if (email.validity.typeMismatch) {

              
                email.setCustomValidity(
                    "Please enter an email in the correct format."
                );

            } else {

               
                email.setCustomValidity("");

            }

            
            let isValid = email.checkValidity();

            if (!isValid) {

                email.reportValidity();

                
                console.log(email.validationMessage);

                error.textContent = email.validationMessage;

            } else {

                error.textContent = "Email is valid!";
                console.log("Email is valid!");

            }
        }
