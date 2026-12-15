
import { chests } from "./scripts/treasure/treasureTT.js";
const selection = document.querySelector('#collectionSelect');
const startWorld = document.querySelector('.startWorld')
const world = document.querySelectorAll('.worldId');
const worldAlt = document.querySelector('.worldAlt');
const worldEnd = document.querySelector('.worldEnd');
const worldBook = document.querySelector('.worldBook');
const treasure = document.querySelectorAll('.treasureContainer');
const trinity = document.querySelectorAll('.trinityContainer');
const puppy = document.querySelectorAll('.puppyContainer');
// const detailList = document.querySelector('#detailList');

selection.value = "default";

selection.addEventListener("change", function() {
    if (selection.value === 'treasure') {
        document.querySelector('#collectionType').textContent = "Treasures"
        document.querySelector('#explanation').textContent = "This is a guide to all the locations of the chests in each world"
        startWorld.hidden = false;
        world.forEach(div => div.hidden = false);
        worldAlt.hidden = false;
        worldEnd.hidden = false;
        worldBook.hidden = false;
        treasure.forEach(div => div.hidden = false);
        trinity.forEach(div => div.hidden = true);
        puppy.forEach(div => div.hidden = true);

        renderTreasure('traverseTown', 'treasureContainer', chests);
    }
    else if (selection.value === 'trinities') {
        document.querySelector('#collectionType').textContent = "Trinities"
        document.querySelector('#explanation').textContent = "This is a guide to all the locations of the trinities in each world"
        startWorld.hidden = true;
        world.forEach(div => div.hidden = false);
        worldAlt.hidden = false;
        worldEnd.hidden = true;
        worldBook.hidden = true;
        treasure.forEach(div => div.hidden = true);
        trinity.forEach(div => div.hidden = false);
        puppy.forEach(div => div.hidden = true);
    }
    else if (selection.value === 'puppies') {
        document.querySelector('#collectionType').textContent = "Puppies"
        document.querySelector('#explanation').textContent = "This is a guide to all the locations of the dalmations in each world"
        startWorld.hidden = true;
        world.forEach(div => div.hidden = false);
        worldAlt.hidden = true;
        worldEnd.hidden = true;
        worldBook.hidden = true;
        treasure.forEach(div => div.hidden = true);
        trinity.forEach(div => div.hidden = true);
        puppy.forEach(div => div.hidden = false);
    }
    else {
        document.querySelector('#collectionType').textContent = ""
        document.querySelector('#explanation').textContent = ""
        startWorld.hidden = true;
        world.forEach(div => div.hidden = true);
        worldAlt.hidden = true;
        worldEnd.hidden = true;
        worldBook.hidden = true;
        treasure.forEach(div => div.hidden = true);
        trinity.forEach(div => div.hidden = true);
        puppy.forEach(div => div.hidden = true);
    }
});

function renderTreasure(world, catagoryClass, chest) {
    const sectionList = document.querySelector(
        `[data-world="${world}"] .${catagoryClass} #detailList`
    );
    console.log("1. World found:", document.querySelector(`[data-world="${world}"]`));
    console.log("2. Container found:", document.querySelector(`[data-world="${world}"] .${catagoryClass}`));
    console.log("3. Section found:", document.querySelector(`[data-world="${world}"] .${catagoryClass} #detailList`));
    if (!sectionList) return;

    sectionList.innerHTML = chest.map(chest => `
        <div id="gridItem">
            <p id="item" class="info">${chest.reward}</p>
        </div>
        <div id="gridElement">
            <p id="area" class="info">${chest.area}</p>
            <hr>
            <p id="location" class="info">${chest.location}</p>
        </div>
        <div id="gridElement" ><img class="screenshot" src="${chest.image}" alt="${chest.imgAlt}"></div>
    `).join('');
}

function renderTrinity(world, catagoryClass, trinities) {
    const sectionList = document.querySelector(
        `[data-world="${world}"] .${catagoryClass} #detailList`
    );
    if (!sectionList) return;

    sectionList.innerHTML = chest.map(trinities => `
        <div id="gridElement">
            <img class="trinity" src="${trinities.trinityImg}" alt="${trinities.trinityAlt}">
        </div>
        <div id="gridItem">
            <p id="item" class="info">${trinities.reward}</p>
        </div>
        <div id="gridElement">
            <p id="area" class="info">${trinities.area}</p>
            <hr>
            <p id="location" class="info">${trinities.location}</p>
        </div>
        <div id="gridElement" ><img class="screenshot" src="${trinities.image}" alt="${trinities.imgAlt}"></div>
    `).join('');
}

function renderPuppy(world, catagoryClass, puppies) {
    const sectionList = document.querySelector(
        `[data-world="${world}"] .${catagoryClass}  `
    );
    if (!sectionList) return;

    sectionList.innerHTML = chest.map(puppies => `
        <div id="gridElement"><p>${puppies.number}</p></div>
        <div id="gridItem">
            <p id="item" class="info">${puppies.reward}</p>
        </div>
        <div id="gridElement">
            <p id="area" class="info">${puppies.area}</p>
            <hr>
            <p id="location" class="info">${puppies.location}</p>
        </div>
        <div id="gridElement" ><img class="screenshot" src="${puppies.image}" alt="${puppies.imgAlt}"></div>
    `).join('');
}