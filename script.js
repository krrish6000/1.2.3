const canvas = document.getElementById("canvas");
const undoBtn = document.getElementById("undoBtn");
const countEl = document.getElementById("count");

let circles = [];

canvas.addEventListener("click", (e) => {
  const rect = canvas.getBoundingClientRect();

  const circle = document.createElement("div");
  circle.className = "circle";
  circle.style.left = `${e.clientX - rect.left}px`;
  circle.style.top = `${e.clientY - rect.top}px`;

  canvas.appendChild(circle);
  circles.push(circle);

  updateCount();
});

undoBtn.addEventListener("click", () => {
  if (circles.length === 0) return;

  const lastCircle = circles.pop();
  canvas.removeChild(lastCircle);

  updateCount();
});

function updateCount() {
  countEl.textContent = circles.length;
}
