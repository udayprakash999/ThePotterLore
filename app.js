import potterMovies from "./scripts/movieData.js";
import { randomSpell } from "./scripts/spellData.js";

async function getSpell() {
  const spell = await randomSpell();
  console.log(spell);
}
async function getData() {
  const data = await potterMovies();
  console.log(data);
}

getData();
getSpell();
