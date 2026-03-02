import { resolve } from "dns";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

export class Menu {
  static async ask(question) {
    return new Promise((resolve) => {
      rl.question(`${question} `, (answer) => resolve(answer));
    });
  }

  static async selectPlayers(availableCharacters) {
    console.log("\n--- SELEÇÃO DE CORREDORES ---");
    availableCharacters.forEach((char, index) => {
      console.log(
        `${index + 1}. ${char.NAME} (Vel: ${char.VELOCITY}, Pwr: ${char.POWER})`,
      );
    });

    const p1Index = await this.ask("\nEscolha o Jogador 1 (número):");
    const p2Index = await this.ask("Escolha o Jogador 2 (número):");

    return [availableCharacters[p1Index - 1], availableCharacters[p2Index - 1]];
  }

  static close() {
    rl.close();
  }
}
