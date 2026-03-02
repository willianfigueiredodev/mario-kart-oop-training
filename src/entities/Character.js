export class Character {
  constructor(name, velocity, maneuverability, power) {
    this.name = name;
    this.VELOCITY = velocity;
    this.MANEUVERABILITY = maneuverability;
    this.POWER = power;
    this.POINTS = 0;
  }

  addPoint() {
    this.POINTS++;
  }

  removePoint() {
    if (this.POINTS > 0) this.POINTS--;
  }

  /* getRollResult(blockType, diceResult) {
    const attributeValue = this[blockType.toUpperCase()];
    return {
      total: diceResult + attributeValue,
      attributeValue
    };
  } */
}
