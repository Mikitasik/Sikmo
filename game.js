const player = { name: "Микита", health: 100, attack: 20 };
const monster = { name: "Гоблін", health: 80, attack: 15 };
const inventory = ["Меч", "Щит", "Зілля здоров'я"];

function attack() {
    monster.health = Math.max(0, monster.health - player.attack);
    console.log(`${player.name} атакує монстра!`);
    console.log(`Здоров'я монстра: ${monster.health} HP`);
}

function monsterAttack() {
    player.health = Math.max(0, player.health - monster.attack);
    console.log("Монстр атакує героя!");
    console.log(`Здоров'я героя: ${player.health} HP`);
}

function showStatus() {
    console.log(`Гравець: ${player.name} — ${player.health} HP`);
    console.log(`Монстр: ${monster.name} — ${monster.health} HP`);
}

console.log("Гра «Битва з монстром»");
console.log(`Інвентар: ${inventory.join(", ")}`);
showStatus();

let round = 1;
while (player.health > 0 && monster.health > 0) {
    console.log(`\n=== Раунд ${round} ===`);
    attack();
    if (monster.health > 0) {
        monsterAttack();
    }
    round++;
}

if (player.health > 0) {
    console.log("\n🏆 Перемога! Герой переміг монстра!");
} else {
    console.log("\nПоразка! Монстр переміг героя!");
}
showStatus();
