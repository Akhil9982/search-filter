// Declare Variables
let input = document.querySelector("#input");
let li = document.querySelectorAll("li");
let noResults = document.getElementById("noResults");

// MAIN CODE
input.addEventListener("input", (details) => {
  searchInput = details.target.value.toLowerCase();
  let matchCount = 0;
  li.forEach((item) => {
    const itemText = item.textContent.toLowerCase();

    if (itemText.includes(searchInput)) {
      item.classList.remove("hidden");
    } else {
      item.classList.add("hidden");
    }
  });

  //    No Results Code
  if (matchCount === 0) {
    noResults.classList.remove("hidden");
  } else {
    noResults.classList.add("hidden");
  }
});
