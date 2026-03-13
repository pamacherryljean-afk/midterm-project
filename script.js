// ---------------- WASTE DATA ----------------
const wasteItems = {
  "banana peel": "bio",
  "food waste": "bio",
  "leaves": "bio",
  "plastic bottle": "recycle",
  "paper": "recycle",
  "cardboard": "recycle",
  "plastic bag": "nonbio",
  "styrofoam": "nonbio",
  "broken glass": "nonbio"
};

const wasteImages = {
  "banana peel": "banana.jpeg",
  "food waste": "wastefood.jpg",
  "leaves": "leaves.jpeg",
  "plastic bottle": "bottle.jpeg",
  "paper": "paper.jpeg",
  "cardboard": "cb.jpeg",
  "plastic bag": "plastic.jpeg",
  "styrofoam": "styro.jpg",
  "broken glass": "glass.jpeg"
};

const wasteDescriptions = {
  "banana peel": "Banana peels are biodegradable and can be composted.",
  "food waste": "Food waste includes leftover or spoiled food. Compost it to reduce landfill waste.",
  "leaves": "Leaves are biodegradable and perfect for composting or mulching.",
  "plastic bottle": "Plastic bottles are recyclable. Rinse and place in recycling bin.",
  "paper": "Paper is recyclable. Avoid mixing with wet or greasy paper.",
  "cardboard": "Cardboard is recyclable. Flatten boxes before recycling.",
  "plastic bag": "Plastic bags are non-biodegradable. Avoid or reuse them.",
  "styrofoam": "Styrofoam is non-biodegradable and not accepted in most recycling programs.",
  "broken glass": "Broken glass is non-biodegradable. Handle carefully and dispose properly."
};

// ---------------- CATEGORY DISPLAY ----------------
function showCategory(category) {
  const display = document.getElementById("categoryDisplay");
  if (!display) return;
  display.innerHTML = "";

  for (let item in wasteItems) {
    if (wasteItems[item] === category) {
      const card = document.createElement("div");
      card.className = "card " + category;

      const imgSrc = wasteImages[item] || "placeholder.png";

      card.innerHTML = `
        <img src="${imgSrc}" alt="${item}">
        <h4>${item}</h4>
        <span class="category-label">${capitalizeCategory(category)}</span>
      `;

      display.appendChild(card);
    }
  }
}

function capitalizeCategory(cat) {
  if (cat === "bio") return "Biodegradable";
  if (cat === "recycle") return "Recyclable";
  if (cat === "nonbio") return "Non-Biodegradable";
  return cat;
}

// ---------------- SEARCH SUGGESTIONS ----------------
function showSuggestions() {
  const input = document.getElementById("searchInput");
  const suggestionBox = document.getElementById("suggestions");
  const definitionBox = document.getElementById("definitionBox");

  if (!input || !suggestionBox || !definitionBox) return;

  const value = input.value.toLowerCase();
  suggestionBox.innerHTML = "";
  definitionBox.innerHTML = "";
  definitionBox.className = "definition-box";

  if (!value) return;

  for (let item in wasteItems) {
    if (item.includes(value)) {
      const li = document.createElement("li");
      li.textContent = item;
      li.onclick = function () {
        input.value = item;
        suggestionBox.innerHTML = "";
        showDescription(item);
      };
      suggestionBox.appendChild(li);
    }
  }
}

function showDescription(item) {
  const definitionBox = document.getElementById("definitionBox");
  if (!definitionBox) return;

  definitionBox.classList.remove("fade-in"); // reset animation

  if (wasteItems[item]) {
    const category = wasteItems[item];
    definitionBox.textContent = wasteDescriptions[item] || "No description available.";
    definitionBox.className = "definition-box " + category + " fade-in";
  } else {
    definitionBox.textContent = "Item not found. Try another waste item.";
    definitionBox.className = "definition-box fade-in";
  }
}

function searchWaste() {
  const input = document.getElementById("searchInput");
  if (!input) return;
  showDescription(input.value.toLowerCase());
}

// ---------------- QUIZ FEATURE ----------------
const quizItems = [
  { item: "banana peel", answer: "bio" },
  { item: "plastic bottle", answer: "recycle" },
  { item: "styrofoam", answer: "nonbio" },
  { item: "paper", answer: "recycle" },
  { item: "food waste", answer: "bio" }
];

let currentQuiz = 0;

function loadQuiz() {
  const question = document.getElementById("quizQuestion");
  if (!question) return;

  question.textContent = `Where should "${quizItems[currentQuiz].item}" go?`;
}

function checkAnswer(choice) {
  const result = document.getElementById("quizResult");
  if (!result) return;

  if (choice === quizItems[currentQuiz].answer) {
    result.textContent = "Correct!";
  } else {
    result.textContent = `Incorrect! Answer: ${capitalizeCategory(quizItems[currentQuiz].answer)}`;
  }

  currentQuiz = (currentQuiz + 1) % quizItems.length;

  setTimeout(() => {
    result.textContent = "";
    loadQuiz();
  }, 1500);
}

window.addEventListener("load", loadQuiz);