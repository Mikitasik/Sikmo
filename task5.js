const users = [
    { name: "Микита", email: "mykyta@example.com", age: 17 },
    { name: "Андрій", email: "andriy@example.com", age: 18 },
    { name: "Олександр", email: "oleksandr@example.com", age: 19 }
];
for (const { name, email, age } of users) {
    console.log(name, email, age);
}
