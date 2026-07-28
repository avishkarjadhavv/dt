// ======================================
// CampusHub Wishlist JavaScript
// File: js/wishlist.js
// ======================================



// ================================
// Elements
// ================================


const wishlistGrid =
document.getElementById("wishlistGrid");


const emptyMessage =
document.getElementById("emptyMessage");





// ================================
// Load Wishlist
// ================================


let wishlistItems = JSON.parse(

    localStorage.getItem("wishlist")

) || [];



let marketProducts = JSON.parse(

    localStorage.getItem("marketProducts")

) || [];





function loadWishlist(){


    wishlistGrid.innerHTML="";



    if(wishlistItems.length===0){


        emptyMessage.style.display="block";


        return;


    }



    emptyMessage.style.display="none";






    wishlistItems.forEach(item=>{


        const product =
        marketProducts.find(
            product=>product.name===item
        );



        if(product){



            createCard(product);



        }

        else{


            createDemoCard(item);


        }



    });



}






// ================================
// Create Product Card
// ================================


function createCard(product){



    const card =
    document.createElement("div");



    card.className =
    "wishlist-card";



    card.innerHTML = `


    <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600">



    <div class="wishlist-info">


        <h3>

        ${product.name}

        </h3>


        <p class="wishlist-price">

        $${product.price}

        </p>



        <p>

        ${product.condition}

        </p>



        <p>

        Seller: ${product.seller}

        </p>




        <div class="card-buttons">


            <a 
            href="product.html"
            class="view-btn">

            View

            </a>



            <button 
            class="remove-btn">

            Remove

            </button>



        </div>



    </div>


    `;



    wishlistGrid.appendChild(card);



    addRemoveEvent(
        card,
        product.name
    );



}







// ================================
// Demo Card
// ================================


function createDemoCard(name){


    const card =
    document.createElement("div");



    card.className =
    "wishlist-card";



    card.innerHTML=`


    <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600">


    <div class="wishlist-info">


    <h3>

    ${name}

    </h3>


    <p class="wishlist-price">

    Saved Product

    </p>



    <div class="card-buttons">


    <a href="product.html"
    class="view-btn">

    View

    </a>



    <button class="remove-btn">

    Remove

    </button>



    </div>


    </div>


    `;



    wishlistGrid.appendChild(card);



    addRemoveEvent(
        card,
        name
    );


}







// ================================
// Remove Item
// ================================


function addRemoveEvent(card,name){


    const button =
    card.querySelector(
        ".remove-btn"
    );



    button.addEventListener(
    "click",
    ()=>{


        wishlistItems =
        wishlistItems.filter(
            item=>item!==name
        );



        localStorage.setItem(

            "wishlist",

            JSON.stringify(wishlistItems)

        );



        card.remove();



        if(wishlistItems.length===0){


            emptyMessage.style.display="block";


        }



    });



}






// Load page

loadWishlist();



console.log(

"Wishlist Loaded ❤️"

);
