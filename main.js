const container = document.getElementById("container");
const button = document.querySelector("button");
let size = 0;
const SIZE_PX = 960;

function generateGrid(size){
    container.innerHTML = "";
    let isDrawing = false;
    const boxSize = SIZE_PX / size;
    for(let i = 0; i < size * size; i++){
        const box = document.createElement("div");
        box.classList.add("box");
        box.style.width = `${boxSize}px`;
        box.style.height = `${boxSize}px`;
        box.addEventListener("mouseover", () => {
            const r = Math.floor(Math.random() * 256);
            const g = Math.floor(Math.random() * 256);
            const b = Math.floor(Math.random() * 256);
            if(isDrawing){
                box.style.backgroundColor = `rgba(${r}, ${g}, ${b})`;
            }
        });
        container.appendChild(box);
    }

    container.addEventListener("click", () => {
        isDrawing = !isDrawing
    });
}

button.addEventListener("click", () => {
    size = Number(prompt("Enter a whole number (0 to 100)"));
    if(isNaN(size) || !Number.isInteger(size) || size > 100){
        size = Number(prompt("Enter a whole number (0 to 100)"))
    }
    generateGrid(size);
});
