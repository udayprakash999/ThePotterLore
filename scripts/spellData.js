async function randomSpell() {
  try {
    const response = await fetch("https://api.potterdb.com/v1/spells");
    if (!response.ok) return;
    const result = await response.json();
    const spells = result.data;
    const filteredSpells = spells.filter(
      (spell) => spell.attributes.incantation && spell.attributes.image,
    );
    const randomSpell = filteredSpells.length
      ? filteredSpells[Math.round(Math.random() * filteredSpells.length)]
      : null;
    return randomSpell;
  } catch (error) {
    console.error(error);
  }
}

export { randomSpell };
