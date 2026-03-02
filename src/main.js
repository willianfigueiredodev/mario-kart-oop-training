import { Character } from "./entities/Character.js";
import { playRaceEngine } from "./engines/RaceEngine.js";
import { Menu } from "./utils/Menu.js";

const characters = [
  new Character("Mario", 4, 3, 3),
  new Character("Luigi", 3, 4, 4),
  new Character("Peach", 3, 4, 2),
  new Character("Yoshi", 2, 4, 3),
  new Character("Bowser", 5, 2, 5),
  new Character("Donkey Kong", 2, 2, 5)
];

(async function main() {
  console.log("🏁 BEM-VINDO AO MARIO KART JS 🏁");

  const [player1, player2] = await Menu.selectPlayers(characters);

  if (!player1 || !player2) {
    console.log("Seleção inválida! Encerrando...");
    Menu.close();
    return;
  }

  console.log(`\n🏎️  Corrida definida: ${player1.NAME} vs ${player2.NAME}`);
  
  await playRaceEngine(player1, player2);

  Menu.close();
})();