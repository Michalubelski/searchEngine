const searchInput = document.querySelector(".search");
const drinkList = document.querySelectorAll("li");

console.log(drinkList);

searchInput.addEventListener("keyup", function () {
  searchItem = searchInput.value.toLowerCase();
  drinkList.forEach((element) => {
    if (element.textContent.toLowerCase().indexOf(searchItem) !== -1) {
      element.style.display = "block";
    } else {
      element.style.display = "none";
    }
  });
});
