export default async function potterMovies() {
  try {
    const response = await fetch("https://api.potterdb.com/v1/movies");
    if (!response.ok) return;
    const result = await response.json();
    return result;
  } catch (error) {
    console.error(error);
  }
}
