const contaiener = document.querySelector(".container");
const btnSignIn = document.getElementById("btn-sign-in");
const btnSignUp = document.getElementById("btn-sign-up");

btnSignIn.addEventListener("click",()=>{
    contaiener.classList.remove("toggle")
});
btnSignUp.addEventListener("click",()=>{
    contaiener.classList.add("toggle")
});