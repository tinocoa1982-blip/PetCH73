// 1. Pet object literals
let pet1 = {
    name: "Walter",
    age: 3,
    gender: "Male",
    service: "Grooming",
    breed: "Golden Retriever"
};

let pet2 = {
    name: "Tato",
    age: 5,
    gender: "Male",
    service: "Bath",
    breed: "Chihuahua"
};

let pet3 = {
    name: "Rocky",
    age: 2,
    gender: "Male",
    service: "Nail Trim",
    breed: "Bulldog"
};

// 2. Function to display the pet names
function displayPets() {
    let petList = document.getElementById("petList");
    let pets = [pet1, pet2, pet3];

    petList.innerHTML = "";

    for (let i = 0; i < pets.length; i++) {
        petList.innerHTML += `<li>${pets[i].name}</li>`;
    }
}

// Call the function so the names show on the page
displayPets();