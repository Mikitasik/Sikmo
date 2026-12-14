const person = {
    firstName: "Микита",
    lastName: "Іваненко",
    age: 17
};
person.email = "mykyta@example.com";
delete person.age;
console.log(person);
