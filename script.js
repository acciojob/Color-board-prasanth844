const container = document.getElementById("board");
const SQUARES = 800;

const colors = [
    "rgb(231, 76, 60)",
    "rgb(142, 68, 173)",
    "rgb(52, 152, 219)",
    "rgb(230, 126, 34)",
    "rgb(46, 204, 113)"
];

for (let i = 0; i < SQUARES; i++) {
    const square = document.createElement("div");
    square.classList.add("square");

    square.addEventListener("mouseover", () => {
        const color = colors[Math.floor(Math.random() * colors.length)];
        square.style.backgroundColor = color;

        setTimeout(() => {
            square.style.backgroundColor = "rgb(29, 29, 29)";
        }, 2000);
    });

    container.appendChild(square);
}
