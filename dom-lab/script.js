const heading = document.getElementById("heading");
const nameInput = document.getElementById("name");
const result = document.getElementById("result");

// Завдання 2. Зміна заголовка
document.getElementById("changeText").addEventListener("click", function () {
    heading.textContent = "Текст успішно змінено!";
    heading.style.color = "#2456b8";
    heading.style.fontSize = "32px";
});

// Завдання 3. Перевірка імені та привітання
document.getElementById("greet").addEventListener("click", function () {
    const name = nameInput.value.trim();

    if (name === "") {
        result.textContent = "Помилка! Введіть ім'я.";
        result.style.color = "red";
    } else {
        result.textContent = `Привіт, ${name}!`;
        result.style.color = "green";
    }
});

// Очищення поля та повідомлення
document.getElementById("clear").addEventListener("click", function () {
    nameInput.value = "";
    result.textContent = "";
    result.style.color = "";
});
