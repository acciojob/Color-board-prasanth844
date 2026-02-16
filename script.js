const container = document.getElementById("board");
const TOTAL = 800;

const colors = [
    "rgb(231, 76, 60)",
    "rgb(142, 68, 173)",
    "rgb(52, 152, 219)",
    "rgb(230, 126, 34)",
    "rgb(46, 204, 113)"
];

for (let i = 0; i < TOTAL; i++) {
    const square = document.createElement("div");
    square.className = "square";

    /* ✅ INLINE default background (CRITICAL for Cypress) */
    square.style.backgroundColor = "rgb(29, 29, 29)";

    square.addEventListener("mouseover", () => {
        const color = colors[Math.floor(Math.random() * colors.length)];
        square.style.backgroundColor = color;

        setTimeout(() => {
            square.style.backgroundColor = "rgb(29, 29, 29)";
        }, 1000);
    });

    container.appendChild(square);
}
