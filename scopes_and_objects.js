let globalCount = 0;

function localScope() {
    let fruitName = "watermelon";
    console.log(localScope);
}

let x = 5
let y = 4

function swapValues(x, y) {
    return[y, x];
}
[x, y] = swapValues(x, y);
console.log(a);
console.log(b);

function Student(firstName, lastName, age, grade) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.grade = grade;
    this.getFullName = function() {
        return this.firstName + " " + this.lastName;
    };
}
let student1 = new Student("Lutfeeya", "Cupido", 23, "C");
let student2 = new Student("Jose", "Dhlamini", 18, "A");
console.log(student1);
console.log(student2);

const userProfile = {
    name: "Lutfeeya Cupido", 
    age: 23,
    adress: {
        street: "35 Yorkshire Crescent",
        city: "Cape Town",
        zipCode: "7785"
    },
    contact: {
        email: "cupidlikeperson@gmail.com",
        phone: "0812173759"
    }
};
console.log(userProfile);