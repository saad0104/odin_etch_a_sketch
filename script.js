const container = document.querySelector("#container");
const btn = document.querySelector("#reset-btn");

function getRandomRGB() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

function createGrid(squarePerSide) {
  container.innerHTML = "";

  const squareSize = 960 / squarePerSide;

  for (let i = 0; i < squarePerSide * squarePerSide; i++) {
    const div = document.createElement("div");
    div.classList.add("square");

    div.style.width = `${squareSize}px`;
    div.style.height = `${squareSize}px`;

    div.dataset.interactions = 0;

    div.addEventListener("mouseenter", () => {
      let count = parseInt(div.dataset.interactions);

      if (count === 0) {
        div.style.backgroundColor = getRandomRGB();
      }

      if (count < 10) {
        count++;
        div.dataset.interactions = count;
        let brightnessValue = 1 - count * 0.1;
        div.style.filter = `brightness(${brightnessValue})`;
      }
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
