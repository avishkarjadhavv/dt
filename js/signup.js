// =====================================
// CampusHub Signup Script
// File: js/signup.js
// =====================================


// Form Elements

const signupForm = document.getElementById("signupForm");

const nameInput = document.getElementById("name");

const emailInput = document.getElementById("collegeEmail");

const departmentInput = document.getElementById("department");

const yearInput = document.getElementById("year");

const passwordInput = document.getElementById("signupPassword");

const confirmPasswordInput = document.getElementById("confirmPassword");

const terms = document.getElementById("terms");

const profileInput = document.getElementById("profile");




// =====================================
// Signup Submit
// =====================================

signupForm.addEventListener("submit",(e)=>{


    e.preventDefault();



    const name = nameInput.value.trim();

    const email = emailInput.value.trim();

    const department = departmentInput.value;

    const year = yearInput.value;

    const password = passwordInput.value;

    const confirmPassword = confirmPasswordInput.value;



    // Empty Check

    if(

        name === "" ||
        email === "" ||
        department === "" ||
        year === "" ||
        password === "" ||
        confirmPassword === ""

    ){

        alert("Please fill all details.");

        return;

    }



    // College Email Validation

    if(!email.includes("@")){

        alert("Please enter a valid college email.");

        return;

    }



    // Password Length

    if(password.length < 6){

        alert(
            "Password must contain minimum 6 characters."
        );

        return;

    }



    // Password Match

    if(password !== confirmPassword){

        alert(
            "Passwords do not match."
        );

        return;

    }



    // Terms Check

    if(!terms.checked){

        alert(
            "Please accept terms and conditions."
        );

        return;

    }



    // Profile Image

    let profileImage = "";

    if(profileInput.files.length > 0){

        profileImage = profileInput.files[0].name;

    }



    // Student Object

    const student = {


        name:name,

        email:email,

        department:department,

        year:year,

        password:password,

        profile:profileImage,

        joined:new Date().toLocaleDateString()


    };




    // Save Data

    localStorage.setItem(

        "studentAccount",

        JSON.stringify(student)

    );



    localStorage.setItem(

        "registered",

        "true"

    );



    alert(

        "Account Created Successfully!"

    );



    window.location.href="login.html";



});





// =====================================
// Password Strength Indicator
// =====================================


passwordInput.addEventListener("input",()=>{


    const value=passwordInput.value;


    if(value.length===0){

        passwordInput.style.borderColor="#ddd";

    }


    else if(value.length<6){

        passwordInput.style.borderColor="red";

    }


    else if(value.length<10){

        passwordInput.style.borderColor="orange";

    }


    else{

        passwordInput.style.borderColor="green";

    }


});





// =====================================
// Profile Preview
// =====================================


profileInput.addEventListener("change",()=>{


    if(profileInput.files.length>0){


        alert(

            "Profile selected: "
            +
            profileInput.files[0].name

        );


    }


});
