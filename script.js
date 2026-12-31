//1.create 256 square box
const container = document.querySelector("#container");

function createGrid (size){
    const squareSize = 596/size;
    for ( let i=0; i< size*size ; i++){
        const square = document.createElement("div");

        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        square.addEventListener( "mouseenter", ()=>{
        square.style.backgroundColor= "black";
    });

    container.appendChild(square);
}
}
createGrid(16);

//2.Change grid or create new grid section
const button = document.querySelector("#change-grid");

button.addEventListener( "click", ()=> {
    const userInput = prompt("Enter the number of squares per side (1-100):");

    const size = Number(userInput);
    if (userInput === null){
        return;
    }

    if (size<1 || size>100 || size%1 !== 0){
        alert ("Please choose a number between 1 and 100.");
        return;
    }

    container.innerHTML = "";
    createGrid(size);
});

const clearButton = document.querySelector("#clear-grid");

clearButton.addEventListener( "click", ()=> {
    const squares = container.querySelectorAll("div");

    squares.forEach((square)=> {
        square.style.backgroundColor = "white";
    });
});
