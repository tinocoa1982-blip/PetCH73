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

// 2. Function to create ONE table row (with a working Delete button)
function addRow(pet) {
    let row = document.createElement("tr");
    row.innerHTML = `
        <td>${pet.name}</td>
        <td>${pet.age}</td>
        <td>${pet.gender}</td>
        <td>${pet.service}</td>
        <td>${pet.breed}</td>
        <td><button class="btn btn-danger delete-btn">Delete</button></td>
    `;

    let petTable = document.getElementById("petTable");
    petTable.appendChild(row);

    // Delete Functionality
    row.querySelector(".delete-btn").addEventListener("click", function(){
        let confirmation = confirm("Are you sure you want to delete this pet?");

        if(confirmation){
            row.remove();

            // also remove the pet from the array
            let index = pets.indexOf(pet);
            if(index > -1){
                pets.splice(index, 1);
            }
        }
    });
}

// 3. Function to display each pet as a table row
function displayRow() {
    let petTable = document.getElementById("petTable");
    petTable.innerHTML = "";

    for (let i = 0; i < pets.length; i++) {
        addRow(pets[i]);
    }
}

// 4. REGISTER PETS (runs when the form is submitted)
function registerPet(event){

    // Prevent the browser from being refreshed
    event.preventDefault();

    // 1. Get the values from the input fields
    let petName = document.getElementById("petName").value.trim();
    let petAge = document.getElementById("petAge").value.trim();
    let petGender = document.getElementById("petGender").value.trim();
    let petService = document.getElementById("petService").value.trim();
    let petBreed = document.getElementById("petBreed").value.trim();

    // Validate the fields
    if(petName != "" && petAge != "" && petGender != "" && petService != "" && petBreed != ""){

        // 2. Use the values to create the object using the constructor
        let newPet = new Pet(petName, petAge, petBreed, petGender, petService);

        // 3. Add it to the array and the table
        pets.push(newPet);
        addRow(newPet);

        // 4. Clear the input fields
        document.getElementById("petName").value = "";
        document.getElementById("petAge").value = "";
        document.getElementById("petGender").value = "";
        document.getElementById("petService").value = "";
        document.getElementById("petBreed").value = "";

    } else {
        alert("All fields are required");
    }
}

// Call the function so the rows show on the page
displayRow();

<!-- Services Registration Form -->
<form class="bg-light p-3 m-3 border rounded">

    <div class="mb-3">
        <label class="form-label">Service</label>
        <input id="serviceName" class="form-control" type="text" placeholder="Bath">
    </div>

    <div class="mb-3">
        <label class="form-label">Description</label>
        <input id="serviceDescription" class="form-control" type="text" placeholder="Includes shampoo and...">
    </div>

    <div class="mb-3">
        <label class="form-label">Price</label>
        <input id="servicePrice" class="form-control" type="number" placeholder="34.99" step="any">
    </div>

    <div class="d-flex justify-content-end gap-3">
        <button id="registerService" class="btn btn-primary" type="submit">Register</button>
        <button class="btn btn-secondary" type="reset">Reset</button>
    </div>