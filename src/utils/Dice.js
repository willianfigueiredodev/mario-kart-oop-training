export async function getRandomBlock() {
    const random = Math.random();
    if (random < 0.25) return "RETA";
    if (random < 0.50) return "CURVA";
    if (random < 0.75) return "CONFRONTO";
    return "ANTIGRAVITY";
}

export async function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
}