// ======================================
// CampusHub Sell JavaScript
// File: js/sell.js
// ======================================



// ================================
// Form Elements
// ================================


const sellForm = document.getElementById("sellForm");


const productName =
document.getElementById("productName");


const category =
document.getElementById("category");


const price =
document.getElementById("price");


const condition =
document.getElementById("condition");


const description =
document.getElementById("description");


const sellerName =
document.getElementById("sellerName");


const phone =
document.getElementById("phone");


const productImage =
document.getElementById("productImage");







// ================================
// Submit Product
// ================================


sellForm.addEventListener("submit",(e)=>{


    e.preventDefault();



    if(

        productName.value.trim()==="" ||
        category.value==="" ||
        price.value==="" ||
        description.value.trim()==="" ||
        sellerName.value.trim()==="" ||
        phone.value.trim()===""

    ){


        alert(
            "Please fill all details."
        );


        return;


    }






    // Image name

    let image="";


    if(productImage.files.length>0){


        image =
        productImage.files[0].name;


    }







    const newProduct = {


        id:Date.now(),


        name:
        productName.value,


        category:
        category.value,


        price:
        price.value,


        condition:
        condition.value,


        description:
        description.value,


        seller:
        sellerName.value,


        phone:
        phone.value,


        image:image,


        date:
        new Date().toLocaleDateString()


    };







    // Get existing products


    let products = JSON.parse(

        localStorage.getItem(
            "marketProducts"
        )

    ) || [];







    // Add new product


    products.push(newProduct);






    localStorage.setItem(

        "marketProducts",

        JSON.stringify(products)

    );






    alert(

        "Your item has been posted successfully!"

    );






    window.location.href =
    "campusmarket.html";



});







// ================================
// Image Preview Message
// ================================


productImage.addEventListener(
"change",
()=>{


    if(productImage.files.length>0){


        alert(

        "Image selected: "
        +
        productImage.files[0].name

        );


    }


});







console.log(

"Sell Page Loaded 📦"

);
