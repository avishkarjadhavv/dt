// ======================================
// CampusHub Network JavaScript
// File: js/network.js
// ======================================



// ================================
// Student Search
// ================================


const searchInput = document.getElementById("studentSearch");

const studentCards = document.querySelectorAll(".student-card");



if(searchInput){


searchInput.addEventListener("keyup",()=>{


    const value = searchInput.value.toLowerCase();



    studentCards.forEach(card=>{


        const name = card
        .querySelector("h3")
        .innerText
        .toLowerCase();


        const skill = card
        .querySelector("span")
        .innerText
        .toLowerCase();



        if(

            name.includes(value) ||

            skill.includes(value)

        ){

            card.style.display="block";

        }

        else{

            card.style.display="none";

        }



    });



});


}





// ================================
// Connect Buttons
// ================================


const connectButtons = document.querySelectorAll(
    ".student-card button"
);



connectButtons.forEach(button=>{


    button.addEventListener("click",()=>{


        if(button.innerText==="Connect"){


            button.innerText="Requested";

            button.style.background="#4CAF50";


            showMessage(
                "Connection request sent!"
            );


        }


        else{


            button.innerText="Connect";

            button.style.background="#1565C0";


        }



    });



});






// ================================
// Internship Apply
// ================================


const applyButtons=document.querySelectorAll(
    ".internship-card button"
);



applyButtons.forEach(button=>{


    button.addEventListener("click",()=>{


        button.innerText="Applied ✓";

        button.style.background="#4CAF50";


        showMessage(
            "Application submitted successfully!"
        );


    });


});






// ================================
// Club Click
// ================================


const clubs=document.querySelectorAll(".club");



clubs.forEach(club=>{


    club.addEventListener("click",()=>{


        const clubName =
        club.querySelector("h3").innerText;


        showMessage(

            "Joined " + clubName

        );


    });


});






// ================================
// Notification Function
// ================================


function showMessage(text){


    const notification=document.createElement("div");


    notification.className="network-toast";


    notification.innerHTML=text;



    document.body.appendChild(notification);



    setTimeout(()=>{


        notification.classList.add("show");


    },100);



    setTimeout(()=>{


        notification.classList.remove("show");


        setTimeout(()=>{


            notification.remove();


        },400);



    },2500);



}





// ================================
// Add Toast Styling
// ================================


const style=document.createElement("style");


style.innerHTML=`


.network-toast{


position:fixed;

right:25px;

bottom:25px;

background:#1565C0;

color:white;

padding:15px 25px;

border-radius:30px;

box-shadow:0 10px 25px rgba(0,0,0,.2);

transform:translateY(100px);

opacity:0;

transition:.4s;

z-index:9999;


}



.network-toast.show{


transform:translateY(0);

opacity:1;


}



`;



document.head.appendChild(style);





console.log(

"CampusHub Network Loaded 🚀"

);
