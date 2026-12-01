// imports
import potterMovies from "./scripts/movieData.js";
import { randomSpell } from "./scripts/spellData.js";

// variables
const spellContainer = document.getElementById("spellContainer");

async function getSpell() {
  const theSpell = await randomSpell();
  console.log(theSpell);
  const spell = theSpell.attributes;

  const spellWrapper = document.createElement("div");
  spellWrapper.classList.add("spellWrapper");

  const spellProfile = document.createElement("div");
  spellProfile.classList.add("spellProfile");
  spellProfile.innerHTML = `
    <img src="${spell.image}" alt="${spell.name}">
  `;

  const spellData = document.createElement("div");
  spellData.classList.add("spellData");

  const spellIntro = document.createElement("spellIntro");
  spellIntro.classList.add("spellIntro");
  spellIntro.innerHTML = `
  <h4>The Spell Lore</h4>   
    <h2>${spell.name}</h2>
    ${spell.creator ? `<p>${spell.creator}</p>` : ""}
  `;

  const spellCategory = document.createElement("div");
  spellCategory.classList.add("spellCategory");
  const spellCategories = spell.category.split(" ");
  spellCategories.forEach((category) => {
    const spellTag = document.createElement("div");
    spellTag.classList.add("spellTag");
    spellTag.innerHTML = `${category}`;
    spellCategory.appendChild(spellTag);
  });

  const spellIncantation = document.createElement("div");
  spellIncantation.classList.add("spellIncantation");
  const [incantation, prounciation] = spell.incantation.split("(");
  console.log(incantation, prounciation);
  spellIncantation.innerHTML = `
  <p class="incantation">${incantation}</p>
  <p class="prounciation">(${prounciation}</p>
  `;

  const spellEffect = document.createElement("div");
  spellEffect.classList.add("spellEffect");
  spellEffect.innerHTML = `
  <h3>Spell Effect</h3>
  <p>${spell.effect}</p>
  `;

  const spellInfo = document.createElement("div");
  spellInfo.classList.add("spellInfo");

  if (spell.light) {
    const spellLight = document.createElement("span");
    spellLight.innerHTML = `
    <div class="dot"></div>
    <p>${spell.light}</p>
    `;
    spellInfo.append(spellLight);
  }
  if (spell.hand) {
    const spellHand = document.createElement("span");
    spellHand.innerHTML = `
    <p>Hand: ${spell.hand}`;
    spellInfo.append(spellHand);
  }

  const spellLink = document.createElement("div");
  spellLink.classList.add("spellLink");
  spellLink.innerHTML = `<a href="${spell.wiki}" target="_blank">Check Out The Lore →</a>`;

  spellData.append(
    spellIntro,
    spellCategory,
    spellIncantation,
    spellEffect,
    spellInfo,
    spellLink,
  );
  spellWrapper.append(spellProfile, spellData);
  spellContainer.appendChild(spellWrapper);
}
async function getData() {
  const data = await potterMovies();
  console.log(data);
}

getData();
getSpell();
