// ======================================
// CampusHub Messages JavaScript
// File: js/messages.js
// ======================================



// ================================
// Elements
// ================================


const messageInput =
document.getElementById("messageInput");


const sendButton =
document.getElementById("sendButton");


const chatBox =
document.getElementById("chatBox");







// ================================
// Load Saved Messages
// ================================


let messages = JSON.parse(

    localStorage.getItem("messages")

) || [];





function loadMessages(){


    messages.forEach(msg=>{


        createMessage(
            msg.text,
            msg.type,
            msg.time
        );


    });


}






// ================================
// Send Message
// ================================


function sendMessage(){


    const text =
    messageInput.value.trim();




    if(text===""){

        return;

    }





    const time =
    new Date().toLocaleTimeString(
        [],
        {
            hour:"2-digit",
            minute:"2-digit"
        }
    );






    const message = {


        text:text,


        type:"sent",


        time:time


    };





    messages.push(message);



    localStorage.setItem(

        "messages",

        JSON.stringify(messages)

    );





    createMessage(

        text,

        "sent",

        time

    );




    messageInput.value="";



}







// ================================
// Create Message Bubble
// ================================


function createMessage(
text,
type,
time
){



    const div =
    document.createElement("div");



    div.className =
    "message " + type;



    div.innerHTML = `


    ${text}


    <span>

    ${time}

    </span>


    `;



    chatBox.appendChild(div);



    chatBox.scrollTop =
    chatBox.scrollHeight;



}







// ================================
// Events
// ================================


sendButton.addEventListener(
"click",
sendMessage
);





messageInput.addEventListener(
"keypress",
(e)=>{


    if(e.key==="Enter"){


        sendMessage();


    }


});







// Load Existing Chat

loadMessages();






console.log(

"CampusHub Messaging Loaded 💬"

);
