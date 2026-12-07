// 1. set up game board, initilize characters
const character = {
    image: new Image(),
    x: 10,
    y: 450,
    velocityY: 0
}

let gravity = -0.1

let canvas = document.querySelector("canvas");
canvas.width = 800;
canvas.height = 1200;

let context = canvas.getcontext("2d");

// put the image on the canvas and tell it where to be placed
character.image.src = "Screenshot (9).png"
character.image.onload = function() {
    context.drawImage(character.image, character.x, character.y, 50, 50)
}

// 2. Game Loop
setInterval(update, 30);

function update() {
    // reset game screen
    context.clearRect(0,0, 800, 1200);
    
    // update character position based on velocityY
    character.velocityY += gravity;
    character.y = Math.min(character.y + character.velocityY, 450);
    context.drawImage(character.image, character.x, character.y, 50, 50);

}

// 3. Helper functions
    // detecting button presses
document.addEventListener("keydown", (e) => {
    if (e.code == "Space") {
        // then jump
        character.velocityY = -10
    }
})
    // detecting collisions