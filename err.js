

        
// Selecting DOM elements for report

let productContainer = document.getElementById("products");
let errorMsg = document.getElementById("error");

/*
 Fetching product data from public API for reference
*/
    fetch("https://fakestoreapi.com/products")

// Converting API response into JSON format
    .then(response => response.json())

// Handling function

    .then(data => {

// Looping through each product

        data.forEach(product => {

// Creating new div element

            let div = document.createElement("div");

// Add style for class

            div.classList.add("product");

// Dynamically call the product list

            div.innerHTML = `
                <h3>${product.title}</h3>
                <img src="${product.image}" alt="Product Image">
                <p>₹ ${product.price}</p>
            `;

// Appending product to container

            productContainer.appendChild(div);
        });
    })

// api errors 

    .catch(error => {
        errorMsg.textContent = "Failed to load products!";
        console.error("API Error:", error);
    });
