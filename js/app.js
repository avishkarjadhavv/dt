// ===============================
// CampusHub - Main JavaScript
// ===============================

// Smooth fade-in animation
const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{

    threshold:0.15

});

document.querySelectorAll(".card,.preview,.hero-left,.hero-right").forEach(el=>{

    observer.observe(el);

});


// ===============================
// Navbar Active Link
// ===============================

const navLinks=document.querySelectorAll("nav ul li a");

navLinks.forEach(link=>{

    link.addEventListener("click",function(){

        navLinks.forEach(item=>{

            item.classList.remove("active");

        });

        this.classList.add("active");

    });

});


// ===============================
// Hero Button Animation
// ===============================

const primary=document.querySelector(".primary");

if(primary){

    primary.addEventListener("mouseenter",()=>{

        primary.style.transform="scale(1.05)";

    });

    primary.addEventListener("mouseleave",()=>{

        primary.style.transform="scale(1)";

    });

}


// ===============================
// Notification Popup
// ===============================

window.addEventListener("load",()=>{

    setTimeout(()=>{

        createNotification("🎉 Welcome to CampusHub!");

    },1000);

});


function createNotification(text){

    const note=document.createElement("div");

    note.className="notification";

    note.innerHTML=text;

    document.body.appendChild(note);

    setTimeout(()=>{

        note.classList.add("visible");

    },100);

    setTimeout(()=>{

        note.classList.remove("visible");

        setTimeout(()=>{

            note.remove();

        },500);

    },3500);

}


// ===============================
// Counter Animation
// ===============================

const stats=document.querySelectorAll(".counter");

stats.forEach(counter=>{

    counter.innerText="0";

    const update=()=>{

        const target=+counter.getAttribute("data-target");

        const current=+counter.innerText;

        const increment=target/100;

        if(current<target){

            counter.innerText=Math.ceil(current+increment);

            setTimeout(update,20);

        }else{

            counter.innerText=target;

        }

    };

    update();

});


// ===============================
// Scroll To Top Button
// ===============================

const topButton=document.createElement("button");

topButton.innerHTML="↑";

topButton.id="topBtn";

document.body.appendChild(topButton);

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topButton.style.display="block";

    }

    else{

        topButton.style.display="none";

    }

});

topButton.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


// ===============================
// Theme Toggle (Future Use)
// ===============================

const theme=document.createElement("button");

theme.innerHTML="🌙";

theme.id="themeBtn";

document.body.appendChild(theme);

theme.addEventListener("click",()=>{

    document.body.classList.toggle("dark-mode");

});


// ===============================
// Floating Cards Effect
// ===============================

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        const rotateY=(x-rect.width/2)/20;

        const rotateX=(rect.height/2-y)/20;

        card.style.transform=`rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="rotateX(0) rotateY(0)";

    });

});


// ===============================
// Console Message
// ===============================

console.log("CampusHub Loaded Successfully 🚀");


// ======================================
// CampusHub Global Enhancements
// Add this below your existing app.js code
// ======================================


// Current User Display

let currentUser =
JSON.parse(
    localStorage.getItem("currentUser")
) || null;



document.querySelectorAll(".user-name")
.forEach(element => {

    element.innerText =
    currentUser
    ? currentUser.name
    : "Student";

});




// Active Navbar Link

const currentPage =
window.location.pathname.split("/").pop();


document.querySelectorAll("nav a")
.forEach(link => {


    if(link.getAttribute("href") === currentPage){

        link.classList.add("active");

    }


});




// Marketplace Count

function updateMarketCount(){


    const badge =
    document.querySelector(".market-count");


    if(!badge) return;



    const products =
    JSON.parse(
        localStorage.getItem("marketProducts")
    ) || [];



    badge.innerText =
    products.length;


}


updateMarketCount();




// Global Logout

function logoutUser(){

    localStorage.removeItem(
        "currentUser"
    );


    window.location.href =
    "login.html";

}
