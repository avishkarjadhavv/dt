// ======================================
// CampusHub Dashboard JavaScript
// File: js/dashboard.js
// ======================================



// ================================
// Login Protection
// ================================


const loggedIn = localStorage.getItem("loggedIn");


if(!loggedIn){

    alert("Please login first.");

    window.location.href="login.html";

}





// ================================
// Load Student Data
// ================================


const studentData = JSON.parse(

    localStorage.getItem("studentAccount")

);



const studentName = document.getElementById("studentName");



if(studentData && studentName){

    studentName.innerText = studentData.name;

}



// ================================
// Like Button
// ================================


const likeButtons = document.querySelectorAll(".actions button");



likeButtons.forEach(button=>{


    if(button.innerHTML.includes("heart")){


        button.addEventListener("click",()=>{


            if(button.classList.contains("liked")){


                button.classList.remove("liked");

                button.style.color="#555";


                button.innerHTML=

                `
                <i class="fa-solid fa-heart"></i>
                Like
                `;


            }


            else{


                button.classList.add("liked");

                button.style.color="red";


                button.innerHTML=

                `
                <i class="fa-solid fa-heart"></i>
                Liked
                `;


            }


        });


    }


});





// ================================
// Connect Buttons
// ================================


const connectButtons = document.querySelectorAll(".student button");



connectButtons.forEach(btn=>{


    btn.addEventListener("click",()=>{


        if(btn.innerText==="Connect"){


            btn.innerText="Requested";

            btn.style.background="#4CAF50";


        }


        else{


            btn.innerText="Connect";

            btn.style.background="#1565C0";


        }


    });


});





// ================================
// Create Post Demo
// ================================


const postInput=document.querySelector(".create-post input");



if(postInput){


postInput.addEventListener("keypress",(e)=>{


    if(e.key==="Enter"){


        const text=postInput.value.trim();



        if(text===""){

            return;

        }



        createPost(text);



        postInput.value="";


    }


});


}




function createPost(content){



    const feed=document.querySelector(".feed");



    const post=document.createElement("div");


    post.className="post";



    post.innerHTML=`

    <div class="post-header">

        <img src="https://randomuser.me/api/portraits/men/32.jpg">

        <div>

            <h4>

            ${studentData ? studentData.name : "Student"}

            </h4>

            <p>

            Just now

            </p>

        </div>

    </div>


    <p>

    ${content}

    </p>


    <div class="actions">

        <button>

        <i class="fa-solid fa-heart"></i>

        Like

        </button>


        <button>

        <i class="fa-solid fa-comment"></i>

        Comment

        </button>


        <button>

        <i class="fa-solid fa-share"></i>

        Share

        </button>


    </div>

    `;



    feed.insertBefore(

        post,

        feed.children[1]

    );


}





// ================================
// Search Demo
// ================================


const searchBox=document.querySelector(".search input");



if(searchBox){


searchBox.addEventListener("keyup",()=>{


    console.log(

        "Searching:",
        searchBox.value

    );


});


}





// ================================
// Logout Function
// ================================


function logout(){


    localStorage.removeItem("loggedIn");


    window.location.href="login.html";


}





console.log(

"CampusHub Dashboard Loaded 🚀"

);
