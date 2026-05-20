const cl = console.log;
const addBtn = document.getElementById("add-btn");
const blocks = document.getElementById("blocks");

addBtn.addEventListener("click", () => {
  const block = document.createElement("div");

  block.style.width = "80px";
  block.style.height = "50px";
  block.style.backgroundColor = getRandomColor();
  block.style.cursor = "pointer";

  block.addEventListener("click", () => {
      block.remove();
      cl("Блок видалено");
  });

  blocks.appendChild(block);
  cl("Блок створено");
});

function getRandomColor() {
  const colors = [
    "green",
    "violet",
    "blue",
    "gold",
    "lime",,
    "yellow",
    "brown",
  ];

  const randomIndex = Math.floor(Math.random() * colors.length);
  return colors[randomIndex];
}
