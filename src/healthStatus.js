export function healthStatus(character) {
  if (!character || typeof character.health !== 'number') {
    throw new Error('Invalid character object or health value');
  }

  if (character.health > 50) {
    return 'healthy';
  }
  if (character.health >= 15) {
    return 'wounded';
  }
  return 'critical';
}
