// ================================
// CampusHub Login Script
// File: js/login.js
// ================================

// Demo Account
const demoEmail = "student@college.edu";
const demoPassword = "123456";

// Elements
const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const remember = document.getElementById("remember");
const togglePassword = document.getElementById("togglePassword");

// -----------------------------
// Remember Me
// -----------------------------
window.onload = () => {

    const savedEmail = localStorage.getItem("rememberEmail");

    if(savedEmail){

        email.value = savedEmail;
        remember.checked = true;

    }

};

// -----------------------------
// Show / Hide Password
// -----------------------------
togglePassword.addEventListener("click", () => {

    if(password.type === "password"){

        password.type = "text";

        togglePassword.innerHTML =
        '<i class="fa-solid fa-eye-slash"></i>';

    }

    else{

        password.type = "password";

        togglePassword.innerHTML =
        '<i class="fa-solid fa-eye"></i>';

    }

});

// -----------------------------
// Login
// -----------------------------
form.addEventListener("submit",(e)=>{

    e.preventDefault();

    const userEmail = email.value.trim();
    const userPassword = password.value.trim();

    if(userEmail === ""){

        alert("Please enter your email.");

        return;

    }

    if(userPassword === ""){

        alert("Please enter your password.");

        return;

    }

    if(

        userEmail === demoEmail &&
        userPassword === demoPassword

    ){

        // Save login

        localStorage.setItem("loggedIn","true");

        localStorage.setItem("studentName","Rahul Sharma");

        localStorage.setItem("studentEmail",userEmail);

        // Remember Me

        if(remember.checked){

            localStorage.setItem(

                "rememberEmail",

                userEmail

            );

        }

        else{

            localStorage.removeItem("rememberEmail");

        }

        alert("Login Successful!");

        window.location.href="dashboard.html";

    }

    else{

        alert("Invalid Email or Password");

    }

});

// -----------------------------
// Social Buttons
// -----------------------------
document.querySelector(".google")
.addEventListener("click",()=>{

    alert("Google Login UI (Demo)");

});

document.querySelector(".microsoft")
.addEventListener("click",()=>{

    alert("Microsoft Login UI (Demo)");

});

// -----------------------------
// Forgot Password
// -----------------------------
document.querySelector(".options a")
.addEventListener("click",(e)=>{

    e.preventDefault();

    alert(
        "Password reset feature will be added later."
    );

});
