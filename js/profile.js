// ======================================
// CampusHub Profile JavaScript
// File: js/profile.js
// ======================================



// ================================
// Profile Elements
// ================================


const editButton =
document.querySelector(".edit-btn");


const profileName =
document.querySelector(".profile-info h1");


const department =
document.querySelector(".profile-info h3");


const profileDetails =
document.querySelectorAll(".profile-info p");






// ================================
// Load Saved Profile
// ================================


let savedProfile = JSON.parse(

    localStorage.getItem("profile")

) || {};



if(savedProfile.name){


    profileName.innerText =
    savedProfile.name;


}



if(savedProfile.department){


    department.innerText =
    savedProfile.department;


}



if(savedProfile.location){


    profileDetails[1].innerHTML =

    `
    <i class="fa-solid fa-location-dot"></i>
    ${savedProfile.location}
    `;


}








// ================================
// Edit Profile
// ================================


editButton.addEventListener(
"click",
()=>{


    let name =
    prompt(
        "Enter your name:",
        profileName.innerText
    );



    if(!name) return;




    let course =
    prompt(
        "Enter department:",
        department.innerText
    );



    let location =
    prompt(
        "Enter location:",
        "Mumbai, India"
    );





    profileName.innerText =
    name;



    department.innerText =
    course;



    profileDetails[1].innerHTML =

    `
    <i class="fa-solid fa-location-dot"></i>
    ${location}
    `;







    const profileData = {


        name:name,


        department:course,


        location:location


    };







    localStorage.setItem(

        "profile",

        JSON.stringify(profileData)

    );





    showMessage(
        "Profile updated successfully!"
    );



});








// ================================
// Notification
// ================================


function showMessage(text){


    const message =
    document.createElement("div");


    message.className =
    "profile-toast";


    message.innerText=text;



    document.body.appendChild(message);




    setTimeout(()=>{


        message.classList.add(
            "show"
        );


    },100);





    setTimeout(()=>{


        message.classList.remove(
            "show"
        );



        setTimeout(()=>{


            message.remove();


        },400);



    },2500);



}







// ================================
// Toast Style
// ================================


const style =
document.createElement("style");



style.innerHTML = `


.profile-toast{


position:fixed;

bottom:25px;

right:25px;

background:#1565C0;

color:white;

padding:15px 25px;

border-radius:30px;

opacity:0;

transform:translateY(100px);

transition:.4s;

z-index:9999;

}



.profile-toast.show{


opacity:1;

transform:translateY(0);


}


`;



document.head.appendChild(style);





console.log(

"CampusHub Profile Loaded 👤"

);
