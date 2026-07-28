// ======================================
// CampusHub Notifications JavaScript
// File: js/notifications.js
// ======================================



// ================================
// Elements
// ================================


const notificationButtons =
document.querySelectorAll(
    ".notification button"
);



const notifications =
document.querySelectorAll(
    ".notification"
);






// ================================
// Load Saved Status
// ================================


let readNotifications = JSON.parse(

    localStorage.getItem(
        "readNotifications"
    )

) || [];






notifications.forEach((notification,index)=>{


    if(
        readNotifications.includes(index)
    ){

        notification.classList.remove(
            "unread"
        );


    }


});







// ================================
// Mark As Read
// ================================


notificationButtons.forEach(
(button,index)=>{


button.addEventListener(
"click",
()=>{


    notifications[index]
    .classList.remove(
        "unread"
    );



    button.innerText =
    "Read ✓";



    button.style.background =
    "#4CAF50";





    if(
        !readNotifications.includes(index)
    ){


        readNotifications.push(index);


    }




    localStorage.setItem(

        "readNotifications",

        JSON.stringify(
            readNotifications
        )

    );



    showToast(
        "Notification marked as read"
    );



});


});







// ================================
// Toast Message
// ================================


function showToast(message){


    const toast =
    document.createElement("div");



    toast.className =
    "notification-toast";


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



style.innerHTML = `


.notification-toast{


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



.notification-toast.show{


opacity:1;

transform:translateY(0);


}


`;



document.head.appendChild(style);






console.log(

"CampusHub Notifications Loaded 🔔"

);
