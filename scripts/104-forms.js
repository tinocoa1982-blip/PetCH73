// CONSTRUCTOR
function Product(nameValue, priceValue, categoryValue){
    this.name = nameValue;
    this.price = priceValue;
    this.category = categoryValue;
}

// REGISTER PRODUCTS
function registerProduct(event){

    // Prevent the browser from being refreshed
    event.preventDefault();

    // 1. Get the values from the input fields
    let productName = document.getElementById("productName").value;
    let productPrice = document.getElementById("productPrice").value;
    let productCategory = document.getElementById("productCategory").value;


    // 2. Use the values to create the object using the constructor
    let newProduct = new Product(productName, productPrice, productCategory);


    // 3. Create the table row and add it into the the table body
    let row = document.createElement("tr");
    row.innerHTML = `
    <td> ${newProduct.name} </td>
    <td> ${newProduct.price} </td>
    <td> ${newProduct.category} </td>
    `;
    let body = document.getElementById("body");
    body.appendChild(row);

    // 4. Clear the input fields
}