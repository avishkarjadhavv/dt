// ======================================
// CampusHub Product JavaScript
// File: js/product.js
// ======================================



// ================================
// Image Gallery
// ================================


const mainImage = document.getElementById("mainImage");

const thumbnails = document.querySelectorAll(
    ".small-images img"
);



thumbnails.forEach(image=>{


    image.addEventListener("click",()=>{


        mainImage.src = image.src;


    });


});






// ================================
// Wishlist
// ================================


const wishlistButton =
document.querySelector(".wishlist");



let savedProducts = JSON.parse(

    localStorage.getItem("wishlist")

) || [];



const currentProduct =
document.querySelector(".details-section h1")
.innerText;





if(savedProducts.includes(currentProduct)){


    wishlistButton.classList.add("active");

    wishlistButton.innerHTML =
    `
    <i class="fa-solid fa-heart"></i>
    Saved
    `;


}






wishlistButton.addEventListener("click",()=>{


    if(savedProducts.includes(currentProduct)){


        savedProducts =
        savedProducts.filter(
            item=>item!==currentProduct
        );


        wishlistButton.classList.remove(
            "active"
        );


        wishlistButton.innerHTML =
        `
        <i class="fa-solid fa-heart"></i>
        Save
        `;


        showToast(
            "Removed from wishlist"
        );


    }

    else{


        savedProducts.push(
            currentProduct
        );


        wishlistButton.classList.add(
            "active"
        );


        wishlistButton.innerHTML =
        `
        <i class="fa-solid fa-heart"></i>
        Saved
        `;


        showToast(
            "Added to wishlist ❤️"
        );


    }




    localStorage.setItem(

        "wishlist",

        JSON.stringify(savedProducts)

    );



});






// ================================
// Contact Seller
// ================================


const contactButton =
document.querySelector(".contact");



contactButton.addEventListener("click",()=>{


    alert(

    "Seller contact request sent!\nSeller will respond soon."

    );


});






// ================================
// Toast Message
// ================================


function showToast(message){


    const toast =
    document.createElement("div");


    toast.className="product-toast";


    toast.innerText=message;


    document.body.appendChild(toast);



    setTimeout(()=>{


        toast.classList.add("show");


    },100);



    setTimeout(()=>{


        toast.classList.remove("show");


        setTimeout(()=>{

            toast.remove();

        },400);



    },2500);



}





// Toast Styling

const style=document.createElement("style");


style.innerHTML=`


.product-toast{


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

box-shadow:0 10px 25px rgba(0,0,0,.2);


}



.product-toast.show{


opacity:1;

transform:translateY(0);


}



`;



document.head.appendChild(style);




console.log(

"Product Page Loaded 🛒"

);
