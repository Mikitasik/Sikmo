const car1 = {
    brand: "BMW",
    model: "M5 F90",
    year: 2020
};
const car2 = {
    brand: "BMW",
    model: "M4 G82",
    owner: 1
};
const car3 = { ...car1, ...car2 };
console.log(car3);
