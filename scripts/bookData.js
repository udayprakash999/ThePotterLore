async function potterBooks() {
  try {
    const response = await fetch("https://api.potterdb.com/v1/books");
    if (!response.ok) return;
    const result = await response.json();
    return result;
  } catch (error) {
    console.error(error);
  }
}
export { potterBooks };
