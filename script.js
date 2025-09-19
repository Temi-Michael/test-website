let button = document.getElementById("alertButton");
let prompts = document.getElementById("promptButton");
let styling = document.getElementById("styleButton");
let listInput = document.getElementById("listInput");
let listButton = document.getElementById("listButton");
let list = document.getElementById("itemList");
let listNumb = document.getElementById("listNumb");
let date = document.getElementById("date");

prompts.onclick = function () {
  let num1 = parseFloat(prompt("Enter first number: "));
  let num2 = parseFloat(prompt("Enter second number: "));
  let sum = num1 + num2;
  alert("The sum of " + num1 + " and " + num2 + " is " + sum);
};

button.onclick = function () {
  alert("Welcome to the test document!\n I would be your guide from here on.");
};

styling.onclick = function () {
  let isDark = document.body.dataset.theme === "dark";
  document.body.style.backgroundColor = isDark ? "white" : "black";
  document.body.style.color = isDark ? "black" : "white";
  document.body.style.fontFamily = "Arial, sans-serif";
  document.body.style.textAlign = "center";
  document.body.dataset.theme = isDark ? "light" : "dark";
};

listButton.onclick = function () {
  let itemText = listInput.value.trim();
  if (itemText === "" || itemText.length <= 3) {
    alert("Please enter a valid input that is more than 3 characters long.");
    return;
  }
  let listItem = document.createElement("li");
  listItem.textContent = itemText;
  list.appendChild(listItem);
  listInput.value = "";

  listNumb.textContent = `Your list has ${list.children.length} ${
    list.children.length === 1 ? "item" : "items"
  }`;
};

date.innerHTML = new Date().getFullYear();

// Extra Interactions
let reverseInput = document.getElementById("reverseInput");
let reverseButton = document.getElementById("reverseButton");
let reverseResult = document.getElementById("reverseResult");
let toggleListButton = document.getElementById("toggleListButton");
let listsSection = document.querySelector(".lists");

reverseButton.onclick = function () {
  let text = reverseInput.value;
  if (text.trim() === "") {
    reverseResult.textContent = " (Please enter text)";
    return;
  }
  reverseResult.textContent = `You have converted ${text} into ${
    " " + text.split("").reverse().join("")
  }`;
};

toggleListButton.textContent = "Hide List Section";
toggleListButton.onclick = function () {
  if (listsSection.style.display === "none") {
    listsSection.style.display = "";
    toggleListButton.textContent = "Hide List Section";
  } else {
    listsSection.style.display = "none";
    toggleListButton.textContent = "Show List Section";
  }
};
