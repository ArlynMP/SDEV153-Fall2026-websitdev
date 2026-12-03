
// Candy names, input IDs, and carbohydrate amounts
let candies = [
  { name: "Regular M&M's", id: "regular-mms", carbs: 1 },
  { name: "Peanut M&M's", id: "peanut-mms", carbs: 1 },
  { name: "Snickers Mini", id: "snickers", carbs: 8 },
  { name: "Milky Way Mini", id: "milky-way", carbs: 6 },
  { name: "3 Musketeers Mini", id: "musketeers", carbs: 7 },
  { name: "Twix Mini", id: "twix", carbs: 7 },
  { name: "Skittles", id: "skittles", carbs: 1 },
  { name: "Welch's Gummy", id: "welchs", carbs: 1 },
  { name: "Starburst", id: "starburst", carbs: 4 }
];

let totalCarbs = 0;

// Add selected candy to history
function addCandy() {

    let historyList = document.getElementById("history-list");
    let foundCandy = false;

  // Check candy quantities
    for (let i = 0; i < candies.length; i++) {
    let quantity = Number(document.getElementById(candies[i].id).value);

    if (quantity < 0 || quantity > 10 || !Number.isInteger(quantity)) {
      alert("Please enter a whole number between 0 and 10.");
      return;
    }
  }

  // Calculate carbohydrates and update history
  for (let i = 0; i < candies.length; i++) {
    let quantity = Number(document.getElementById(candies[i].id).value);

    if (quantity > 0) {
      foundCandy = true;

      let carbs = quantity * candies[i].carbs;
      totalCarbs = totalCarbs + carbs;

      let item = document.createElement("li");
      item.textContent = candies[i].name + " (" + quantity +
        " pieces) = " + carbs + " g CHO";

      historyList.appendChild(item);

      document.getElementById(candies[i].id).value = 0;
    }
  }

  if (foundCandy == false) {
    alert("Please enter a candy quantity first.");
  }

  document.getElementById("carb-total").textContent =
    "Candy totals = " + totalCarbs + " g CHO";
}

// Clear the history and total
function clearAll() {
  totalCarbs = 0;

  document.getElementById("history-list").innerHTML = "";

  document.getElementById("carb-total").textContent =
    "Candy totals = 0 g CHO";

  for (let i = 0; i < candies.length; i++) {
    document.getElementById(candies[i].id).value = 0;
  }
}

// Connect buttons to functions
document.getElementById("candy-form").addEventListener("submit", function(event) {
  event.preventDefault();
  addCandy();
});

document.getElementById("clear-all").addEventListener("click", clearAll);