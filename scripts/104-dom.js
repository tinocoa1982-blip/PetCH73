function updateText(){

    // Update h2 text from "Getting Elements" to "Hello Class!"
    // 1. Get the reference to the h2
    let title = document.getElementById("title");

    // 2. Update the text -> textContent or innerHTML
    title.textContent = "Hello class!";

     // Update the p1 color to red and p2 to blue
    // 1. Get the paragaphs
    // let paragaphs = document.querySelector("p"); -> It's getting the first one

    let paragaphs = document.getElementsByClassName("text");
    console.log(paragaphs);

    // 2. Change the color
    paragaphs[0].style.color = '#ae14e1';

    paragaphs[1].style.color = "red";
}

function addItem(){
    // Get what we type in the input field and display the value in the browser
    // 1. Get the value from the input field
    let item = document.getElementById("item").value;
    alert(item);

    // 2. Display the item in the list
    let list = document.getElementById("list");

    list.innerHTML += `
        <li> ${item} </li>
    `;
        // 3. Clear the input field
    document.getElementById("item").value = "";
}
