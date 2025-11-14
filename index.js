const emailEntered = document.querySelector(".enter")
const buttonSumbit = document.querySelector(".arrow-button")
const error = document.querySelector(".errorMessage")
const success = document.querySelector(".successMessage")

buttonSumbit.addEventListener("click", function (){
    const email = emailEntered.value.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!validEmail.test(email)){
        error.style.display = "block";
        emailEntered.style.borderColor = "red";
    } 
    else {
        success.style.display = "block";
        emailEntered.style.borderColor = "green";
    }
})