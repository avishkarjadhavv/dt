// ======================================
// CampusHub Market JavaScript
// File: js/market.js
// ======================================



// ================================
// Product Search
// ================================


const searchInput = document.getElementById("productSearch");

const products = document.querySelectorAll(".product-card");



if(searchInput){


searchInput.addEventListener("keyup",()=>{


    const value = searchInput.value.toLowerCase();



    products.forEach(product=>{


        const name = product
        .querySelector("h3")
        .innerText
        .toLowerCase();



        const seller = product
        .querySelector(".seller")
        .innerText
        .toLowerCase();



        if(

            name.includes(value) ||
            seller.includes(value)

        ){

            product.style.display="block";

        }

        else{

            product.style.display="none";

        }



    });


});


}





// ================================
// Wishlist System
// ================================


let wishlist = JSON.parse(

    localStorage.getItem("wishlist")

) || [];





const wishlistButtons = document.querySelectorAll(".wishlist");



wishlistButtons.forEach(button=>{


    button.addEventListener("click",()=>{


        const card = button.closest(
            ".product-card"
        );



        const productName = card
        .querySelector("h3")
        .innerText;



        if(
            wishlist.includes(productName)
        ){


            wishlist =
            wishlist.filter(
                item=>item!==productName
            );


            button.classList.remove(
                "active"
            );


            showToast(
                "Removed from wishlist"
            );


        }

        else{


            wishlist.push(productName);


            button.classList.add(
                "active"
            );


            showToast(
                "Added to wishlist ❤️"
            );


        }



        localStorage.setItem(

            "wishlist",

            JSON.stringify(wishlist)

        );



    });



});






// ================================
// Contact Seller
// ================================


const buyButtons =
document.querySelectorAll(".buy");



buyButtons.forEach(button=>{


    button.addEventListener("click",()=>{


        const product =
        button.closest(".product-card")
        .querySelector("h3")
        .innerText;



        alert(

        "Seller contact request sent for: "
        + product

        );


    });


});







// ================================
// Category Filter
// ================================


const categories =
document.querySelectorAll(
".category-list div"
);



categories.forEach(category=>{


    category.addEventListener("click",()=>{


        const selected =
        category
        .querySelector("h3")
        .innerText
        .toLowerCase();



        products.forEach(product=>{


            const text =
            product.innerText.toLowerCase();



            if(
                text.includes(
                    selected
                )
            ){

                product.style.display="block";

            }


            else{


                product.style.display="block";


            }



        });



        showToast(

        selected+" category selected"

        );


    });


});







// ================================
// Toast Notification
// ================================


function showToast(message){


    const toast =
    document.createElement("div");



    toast.className="market-toast";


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





// Add Toast CSS

const style=document.createElement("style");


style.innerHTML=`


.market-toast{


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



.market-toast.show{


transform:translateY(0);

opacity:1;


}



`;



document.head.appendChild(style);




console.log(

"CampusHub Market Loaded 🛒"

);
