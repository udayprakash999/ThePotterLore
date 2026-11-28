let loadingTimeline = gsap.timeline({
  delay: 1,
  onComplete: () => {
    document.querySelector("#loading").style.display = "none";
  },
});
loadingTimeline.to(".loading-box .left", {
  xPercent: -100,
  duration: 1.5,
});
loadingTimeline.to(
  ".loading-box .right",
  {
    xPercent: 100,
    duration: 1.5,
  },
  "<",
);
loadingTimeline.to(".loading-box .top", {
  yPercent: -100,
  duration: 1.5,
});
loadingTimeline.to(
  ".loading-box .bottom",
  {
    yPercent: 100,
    duration: 1.5,
  },
  "<",
);
gsap.to(".loading-snitch", {
  scale: 1.2,
  duration: 0.5,
  repeat: -1,
  yoyo: true,
});


import potterMovies from "./scripts/movieData.js";
async function getData() {
  const data = await potterMovies()
  console.log(data)
}

getData()