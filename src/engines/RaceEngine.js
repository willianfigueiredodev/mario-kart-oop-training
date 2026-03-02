import { rollDice, getRandomBlock } from '../utils/Dice.js';

export async function playRaceEngine(character1, character2) {
    for (let round = 1; round <= 5; round++) {
        console.log(`\n🏁 Round ${round}`);

        const block = await getRandomBlock();
        console.log(`Block: ${block}`);

        const diceResult1 = await rollDice();
        const diceResult2 = await rollDice();

        if (block === "ANTIGRAVITY") {
            console.log(`🌌 ANTIGRAVITY ativado para ${character1.NAME} e ${character2.NAME}!`);
            character1.isAntigravity = true;
            character2.isAntigravity = true;
            continue; // Pula o resto do round para iniciar efeito no próximo? A especificação diz "dura apenas 1 round inteiro após ser ativada por um bloco específico" e o plano não especificou como o bloco em si afeta a pontuação do round atual. Presumindo que o bloco em si não pontua e ativa o efeito.
        }

        if (block === "RETA" || block === "CURVA") {
            const attribute = block === "RETA" ? "VELOCITY" : "MANEUVERABILITY";
            
            let total1 = diceResult1 + character1[attribute];
            let total2 = diceResult2 + character2[attribute];

            if (block === "RETA") {
                 if (character1.isAntigravity) {
                     total1 += 2;
                     console.log(`🌌 ${character1.NAME} usou o boost Antigravity! (+2 Vel)`);
                 }
                 if (character2.isAntigravity) {
                     total2 += 2;
                     console.log(`🌌 ${character2.NAME} usou o boost Antigravity! (+2 Vel)`);
                 }
            }
            if (block === "CURVA") {
                 if (character1.isAntigravity) {
                     total1 -= 1;
                     console.log(`⚠️ ${character1.NAME} derrapou na Antigravity! (-1 Mano)`);
                 }
                 if (character2.isAntigravity) {
                     total2 -= 1;
                     console.log(`⚠️ ${character2.NAME} derrapou na Antigravity! (-1 Mano)`);
                 }
            }

            console.log(`${character1.NAME} 🎲: ${diceResult1} + ${character1[attribute]} = ${total1}`);
            console.log(`${character2.NAME} 🎲: ${diceResult2} + ${character2[attribute]} = ${total2}`);

            if (total1 > total2) {
                console.log(`${character1.NAME} scored a point! 🏎️`);
                character1.addPoint();
            } else if (total2 > total1) {
                console.log(`${character2.NAME} scored a point! 🏎️`);
                character2.addPoint();
            }
        }

        if (block === "CONFRONTO") {
            let power1 = diceResult1 + character1.POWER;
            let power2 = diceResult2 + character2.POWER;

            if (character1.isAntigravity) {
                 power1 += 2;
                 console.log(`🌌 ${character1.NAME} usou o boost Antigravity! (+2 Pwr)`);
            }
            if (character2.isAntigravity) {
                 power2 += 2;
                 console.log(`🌌 ${character2.NAME} usou o boost Antigravity! (+2 Pwr)`);
            }

            console.log(`🥊 Battle: ${character1.NAME} vs ${character2.NAME}!`);
            console.log(`${character1.NAME} Power: ${power1} | ${character2.NAME} Power: ${power2}`);

            if (power1 > power2) {
                console.log(`🏆 ${character1.NAME} won the battle! ${character2.NAME} loses 1 point 🐢`);
                character2.removePoint();
            } else if (power2 > power1) {
                console.log(`🏆 ${character2.NAME} won the battle! ${character1.NAME} loses 1 point 🐢`);
                character1.removePoint();
            } else {
                console.log("🤝 Tie! No points lost.");
            }
        }
        console.log("-----------------------------");
        
        // Reset Antigravity after round ends
        character1.isAntigravity = false;
        character2.isAntigravity = false;
    }

    console.log("\n--- FINAL RESULT ---");
    console.log(`${character1.NAME}: ${character1.POINTS} points`);
    console.log(`${character2.NAME}: ${character2.POINTS} points`);
}