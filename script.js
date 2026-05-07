const container = document.querySelector("#container");
const btn = document.querySelector("#reset-btn");


function createGrid(squarePerSide) {
  container.innerHTML = "";

  const squareSize = 960 / squarePerSide;

  for (let i = 0; i < squarePerSide * squarePerSide; i++) {
    const div = document.createElement("div");
    div.classList.add("square");

    div.style.width = `${squareSize}px`;
    div.style.height = `${squareSize}px`;

    div.addEventListener("mouseenter", () => {
      div.style.backgroundColor = "black";
    });
    container.appendChild(div);
  }
}

btn.addEventListener("click", () => {
  let userInput = prompt("Enter a square per side(max 100)");
  userInput = parseInt(userInput);

  if (isNaN(userInput) || userInput < 1 || userInput > 100) {
    alert("Please enter a valid value(between 1 to 100");
  } else {
    createGrid(userInput);
  }
});

createGrid(16);
