
const selection = document.querySelector('#collectionSelect');
const startWorld = document.querySelector('#startWorld')
const world = document.querySelectorAll('.worldId');
const worldAlt = document.querySelector('#worldAlt');
const worldEnd = document.querySelector('#worldEnd');
const worldBook = document.querySelector('#worldBook');

selection.value = "default";

selection.addEventListener("change", function() {
    if (selection.value === 'treasure') {
        startWorld.hidden = false;
        world.forEach(div => div.hidden = false);
        worldAlt.hidden = false;
        worldEnd.hidden = false;
        worldBook.hidden = false;
    }
    else if (selection.value === 'trinities') {
        startWorld.hidden = true;
        world.forEach(div => div.hidden = false);
        worldAlt.hidden = false;
        worldEnd.hidden = true;
        worldBook.hidden = true;
    }
    else if (selection.value === 'puppies') {
        startWorld.hidden = false;
        world.forEach(div => div.hidden = false);
        worldAlt.hidden = false;
        worldEnd.hidden = false;
        worldBook.hidden = false;
    }
    else {
        startWorld.hidden = true;
        world.forEach(div => div.hidden = true);
        worldAlt.hidden = true;
        worldEnd.hidden = true;
        worldBook.hidden = true;
    }
});