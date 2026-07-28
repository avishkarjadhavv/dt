// ======================================
// CampusHub Settings JavaScript
// File: js/settings.js
// ======================================



// ================================
// Elements
// ================================


const nameInput =
document.getElementById("userName");


const emailInput =
document.getElementById("userEmail");


const collegeInput =
document.getElementById("college");


const saveButton =
document.getElementById("saveProfile");


const themeButton =
document.getElementById("themeButton");


const logoutButton =
document.getElementById("logoutButton");







// ================================
// Load Settings
// ================================


let userSettings = JSON.parse(

    localStorage.getItem(
        "userSettings"
    )

) || {};





if(userSettings.name){

    nameInput.value =
    userSettings.name;

}



if(userSettings.email){

    emailInput.value =
    userSettings.email;

}



if(userSettings.college){

    collegeInput.value =
    userSettings.college;

}







// ================================
// Save Settings
// ================================


saveButton.addEventListener(
"click",
()=>{


    const settings = {


        name:
        nameInput.value,


        email:
        emailInput.value,


        college:
        collegeInput.value



    };




    localStorage.setItem(

        "userSettings",

        JSON.stringify(settings)

    );



    showToast(
        "Settings saved successfully!"
    );


});








// ================================
// Dark Mode
// ================================


let darkMode =
localStorage.getItem(
    "darkMode"
);




if(darkMode==="enabled"){


    document.body.classList.add(
        "dark-mode"
    );


    themeButton.innerText =
    "Disable Dark Mode";


}






themeButton.addEventListener(
"click",
()=>{


    document.body.classList.toggle(
        "dark-mode"
    );



    if(
        document.body.classList.contains(
            "dark-mode"
        )
    ){


        localStorage.setItem(
            "darkMode",
            "enabled"
        );


        themeButton.innerText =
        "Disable Dark Mode";


    }

    else{


        localStorage.setItem(
            "darkMode",
            "disabled"
        );


        themeButton.innerText =
        "Enable Dark Mode";


    }



});








// ================================
// Logout
// ================================


logoutButton.addEventListener(
"click",
()=>{


    let confirmLogout =
    confirm(
        "Are you sure you want to logout?"
    );



    if(confirmLogout){


        localStorage.removeItem(
            "currentUser"
        );


        alert(
            "Logged out successfully"
        );



        window.location.href =
        "login.html";


    }



});







// ================================
// Toast
// ================================


function showToast(message){


    const toast =
    document.createElement("div");



    toast.className =
    "settings-toast";



    toast.innerText =
    message;




    document.body.appendChild(toast);




    setTimeout(()=>{


        toast.classList.add(
            "show"
        );


    },100);






    setTimeout(()=>{


        toast.classList.remove(
            "show"
        );



        setTimeout(()=>{


            toast.remove();


        },400);



    },2500);



}







// ================================
// Toast CSS
// ================================


const style =
document.createElement("style");



style.innerHTML=`


.settings-toast{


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



.settings-toast.show{


opacity:1;

transform:translateY(0);


}


`;



document.head.appendChild(style);





console.log(

"CampusHub Settings Loaded ⚙️"

);
