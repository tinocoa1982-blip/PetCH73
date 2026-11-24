// Primitive / Basic
let name = "Andrew";
let age = 30;
let isStudent = false;

let name2 = "Fernanda";
let age2 = 34;
let isStudent2 = false;

// Non-Primitive / Advance (Complex)
let student1 = {
    name: "Fernanda",
    age: 34,
    isStudent: false
};

// 1. Access to the properties -> .
console.log(student1.name);
console.log(student1.age);
console.log(student1.isStudent);

// Exercise:
// Create 2 more objects literal -> student2 and student3.
// Print their name, age, and status (isStudent).
let student2 = {
    name: "Walter",
    age: 8,
    isStudent: false
};

let student3 = {
    name: "Justin",
    age: "30",
    isStudent: true
};

console.log(student2.name);
console.log(student2.age);
console.log(student2.isStudent);

console.log(student3.name);
console.log(student3.age);
console.log(student3.isStudent);

// New Concept - Interpolation
console.log(`The name is ${student2.name}. The age is ${student2.age}.`);

let sentenceContainer = document.getElementById("sentence");

sentenceContainer.innerHTML =
    `<li> Student 1: ${student2.name}.</li>
    <li> Student 2:  ${student3.name}.</li>`;

// ======== ARRAYS RECAP ========
// 1. Define de array -> [ ]
                    // 0          1            2            3
let studentsList = ["Justin", "Desiree" , "Vladimir" , "Andrew" , "Fernanda"];

// 2. Access to an item -> [index]
studentsList[0] // -> Justin
console.log(studentsList[2]);
console.log(studentsList[1]);

// 3. Travel an array -> for loop
for(let i=0; i< studentsList.length; i++){
    console.log(studentsList[i]);
}

// 4. Array of objects
let professorsList = [

    {
        name: "Samantha",
        email: "sjimenez@sdgku.edu",
        age: 31
    },

    {
        name: "Fernanda",
        email: "fmurillo@sdgku.edu",
        age: 35
    },

    {
        name: "Adrian",
        email: "arodriguez@sdgku.edu",
        age: 32
    }

];


// EXERCISE:

// EXERCISE:
// Console Log the First Professor's Name
console.log(professorsList[0].name); // Samantha

// Console log the Third Professor's age
console.log(professorsList[2].age); // 32

// Print this sentence with First professor's information
console.log(`Hey, this is ${professorsList[0].name} and my email is ${professorsList[0].email}.`);
// Hey, this is Samantha and my email is sjimenez@sdgku.edu.