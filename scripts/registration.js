// 1. Pet object literals
let pet1 = {
    name: "Max",
    age: 3,
    gender: "Male",
    service: "Grooming",
    breed: "Golden Retriever"
};

let pet2 = {
    name: "Pop",
    age: 5,
    gender: "Male",
    service: "Bath",
    breed: "Poodle"
};

let pet3 = {
    name: "Rocky",
    age: 2,
    gender: "Male",
    service: "Nail Trim",
    breed: "Bulldog"
};

// Object constructor
function Pet(name, age, breed, gender, service) {
    this.name = name;
    this.age = age;
    this.breed = breed;
    this.gender = gender;
    this.service = service;
}

// Create 3 pets using the constructor
let pet4 = new Pet("Max", 3, "Labrador", "Male", "Grooming");
let pet5 = new Pet("Luna", 2, "Poodle", "Female", "Nail Clipping");
let pet6 = new Pet("Buddy", 5, "Beagle", "Male", "Ear Cleaning");

// All pets in one array
let pets = [pet1, pet2, pet3, pet4, pet5, pet6];

// 2. Function to display each pet as a table row
function displayRow() {
    let petTable = document.getElementById("petTable");
    petTable.innerHTML = "";

    for (let i = 0; i < pets.length; i++) {
        petTable.innerHTML += `
            <tr>
                <td>${pets[i].name}</td>
                <td>${pets[i].age}</td>
                <td>${pets[i].gender}</td>
                <td>${pets[i].service}</td>
                <td>${pets[i].breed}</td>
                <td><button class="btn btn-danger">Delete</button></td>
            </tr>
        `;
    }
}

// Call the function so the rows show on the page
displayRow();