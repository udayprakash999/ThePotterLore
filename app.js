// imports
import { potterBooks } from "./scripts/bookData.js";
import loadingAnimation from "./scripts/loading.js";
import { potterMovies, getMovie } from "./scripts/movieData.js";
import { randomSpell } from "./scripts/spellData.js";

// variables
const spellContainer = document.getElementById("spellContainer");
const movieContainer = document.getElementById("movieContainer");
const bookContainer = document.getElementById("bookContainer");
const galleryContainer = document.getElementById("galleryContainer");
const hboPosters = document.getElementById("hboPosters");

async function getSpell() {
  const theSpell = await randomSpell();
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
async function getMovies() {
  const data = await potterMovies();
  const moviesData = data.data;

  moviesData.forEach((m, index) => {
    const movie = m.attributes;
    const movieCard = document.createElement("div");
    movieCard.classList.add("movieCard");
    movieCard.id = m.id;
    const movieYear = movie.release_date.split("-")[0];
    movieCard.innerHTML = `
      <div class="movieProfile">
        <div class="movieTag">Film ${index + 1} </div>
        <div class="moviePoster">
          <img src=${movie.poster} alt="${movie.title}">
        </div>
      </div>      
      <div class="movieInfo">
        <h3>${movie.title}</h3>
        <span>${movieYear}-${movie.running_time}</span>
      </div>
      `;
    movieContainer.append(movieCard);
    movieCard.addEventListener("click", () => {
      movieById(m.id);
    });
  });
}
// async function movieById(id) {
//   const data = await getMovie(id);
//   console.log(data);
//   const movieData = data.data.attributes;
//   const movieModal = document.createElement("div");
//   movieModal.classList.add("movieModal", "active");
//   movieModal.innerHTML = `
//  <div class="movieProfile">
//               <img src="${movieData.poster}" alt="${movieData.title}">
//             </div>
//             <div class="movieData">
//               <div class="movieInfo">
//                 <h2>${movieData.title}</h2>
//                 <h4>Directed by: ${movieData.dierectors}</h4>
//                 <p>Summary: ${movieData.summary}</p>

//               </div>
//               <div class="movieDetails">
//                 <span>Rating: ${movieData.rating}</span>
//                 <span>${movieData.running_time}</span>
//                 <span>Distributor: ${movieData.distributors[0]}</span>
//                 </div>
//                 <div class="movieMoney">
//                 <span>Box Office: ${movieData.box_office}</span>
//                 <span>Budget: ${movieData.budget}</span>
//               </div>
//             </div>
//   `;
// }
async function getBooks() {
  const data = await potterBooks();
  const booksData = data.data;

  booksData.forEach((b, index) => {
    const book = b.attributes;
    const bookCard = document.createElement("div");
    bookCard.classList.add("bookCard");
    bookCard.id = b.id;
    bookCard.innerHTML = `
      <div class="bookProfile">
      <div class="bookPoster">
      <div class="imageDiv">
      <img src=${book.cover} alt="${book.title}">
      </div>
      </div>
      </div>      
      <div class="bookInfo">
      <div class="bookTag">Volume ${index + 1} </div>
        <h3>${book.title}</h3>
      </div>
      `;
    bookContainer.append(bookCard);
  });
}

function generateGallery() {
  for (let i = 1; i <= 12; i++) {
    const posterCard = document.createElement("div");
    posterCard.classList.add("posterCard");
    posterCard.innerHTML = `
    <div class="imageDiv">
    <img src=./assets/posters/${i}.jpg id=${i} alt="poster image">
    </div>`;

    posterCard.addEventListener("click", () => {
      downloadImage(i);
    });
    galleryContainer.appendChild(posterCard);
  }
}
function hboGallery() {
  for (let i = 20; i >= 1; i--) {
    const hboPoster = document.createElement("div");
    hboPoster.classList.add("hboPoster");
    hboPoster.innerHTML = `<div class="imageDiv"><img src=./assets/newPosters/${i}.jpg id=${i} alt="poster image"></div>`;

    hboPoster.addEventListener("click", () => {
      downloadHBOImage(i);
    });
    hboPosters.appendChild(hboPoster);
  }
}
function downloadImage(id) {
  const image = `./assets/posters/${id}.jpg`;
  console.log(image);
  const downloadLink = document.createElement("a");
  downloadLink.href = image;
  downloadLink.download = `Poster${id}HP.jpg`;
  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);
}
function downloadHBOImage(id) {
  const image = `./assets/newPosters/${id}.jpg`;
  console.log(image);
  const downloadLink = document.createElement("a");
  downloadLink.href = image;
  downloadLink.download = `Poster${id}HP.jpg`;
  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);
}

loadingAnimation();
getMovies();
getBooks();
getSpell();
generateGallery();
hboGallery();
