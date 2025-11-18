document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.querySelector(".search-area input");

  searchInput.addEventListener("focus", () => {
    searchInput.style.borderColor = "#8daa7b";
  });

  searchInput.addEventListener("blur", () => {
    searchInput.style.borderColor = "#ccc";
  });
});