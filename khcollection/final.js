import { chestsTT } from "./scripts/treasure/treasureTT.js";
import { chestsW } from "./scripts/treasure/treasureW.js";
import { chestsOC } from "./scripts/treasure/treasureOC.js";
import { chestsDJ } from "./scripts/treasure/treasureDJ.js";
import { chestsAgr } from "./scripts/treasure/treasureAgr.js";
import { chestsM } from "./scripts/treasure/treasureM.js";
import { chestsAtl } from "./scripts/treasure/treasureAtl.js";
import { chestsHT } from "./scripts/treasure/treasureHT.js";
import { chestsN } from "./scripts/treasure/treasureN.js";
import { chestsHB } from "./scripts/treasure/treasureHB.js";
import { chestsEOTW } from "./scripts/treasure/treasureEOTW.js";
import { chestsHAW } from "./scripts/treasure/treasureHAW.js";

import { trinitysTT } from "./scripts/trinities/trinitiesTT.js";

import { puppiesTT } from "./scripts/puppies/puppiesTT.js";

const selection = document.querySelector('#collectionSelect');
const startWorld = document.querySelector('.startWorld')
const world = document.querySelectorAll('.worldId');
const worldAlt = document.querySelector('.worldAlt');
const worldEnd = document.querySelector('.worldEnd');
const worldBook = document.querySelector('.worldBook');
const treasure = document.querySelectorAll('.treasureContainer');
const trinity = document.querySelectorAll('.trinityContainer');
const puppy = document.querySelectorAll('.puppyContainer');
let dialog = document.querySelector('dialog');
let gallery = document.querySelector('.main-content');
let dialogImage = dialog.querySelector('.preview');
const closeButton = dialog.querySelector('.close-viewer');

let treasureSet = {
    title: "Treasures",
    explanation: "This is a guide to all the locations of the chests in each world",
    importantInfo: "All pictures used are currently placeholders and will be replaced with proper ones in the future. Placeholder pictures borrowed from khguides.com"
}
let trinitySet = {
    title: "Trinities",
    explanation: "This is a guide to all the locations of the trinities in each world",
    importantInfo: "This section is a work in progress. I didn't have enough time to finish it fully."
}
let puppySet = {
    title: "Puppies",
    explanation: "This is a guide to all the locations of the dalmations in each world",
    importantInfo: "This section is a work in progress. I didn't have enough time to finish it fully."
}

selection.value = "default";
selection.addEventListener("change", function() {
    if (selection.value === 'treasure') {
        document.querySelector('#collectionType').textContent = treasureSet.title;
        document.querySelector("#collectionType").hidden = false;
        document.querySelector('#explanation').textContent = treasureSet.explanation;
        document.querySelector("#explanation").hidden = false;
        document.querySelector('#important').textContent = treasureSet.importantInfo;
        document.querySelector("#important").hidden = false;
        startWorld.hidden = false;
        world.forEach(div => div.hidden = false);
        worldAlt.hidden = false;
        worldEnd.hidden = false;
        worldBook.hidden = false;
        treasure.forEach(div => div.hidden = false);
        trinity.forEach(div => div.hidden = true);
        puppy.forEach(div => div.hidden = true);

        renderTreasure('traverseTown', 'treasureContainer', chestsTT);
        renderTreasure('wonderland', 'treasureContainer', chestsW);
        renderTreasure('olympusColiseum', 'treasureContainer', chestsOC);
        renderTreasure('deepJungle', 'treasureContainer', chestsDJ);
        renderTreasure('agrabah', 'treasureContainer', chestsAgr);
        renderTreasure('monstro', 'treasureContainer', chestsM);
        renderTreasure('atlantica', 'treasureContainer', chestsAtl);
        renderTreasure('halloweenTown', 'treasureContainer', chestsHT);
        renderTreasure('neverland', 'treasureContainer', chestsN);
        renderTreasure('hollowBastion', 'treasureContainer', chestsHB);
        renderTreasure('endOfTheWorld', 'treasureContainer', chestsEOTW);
        renderTreasure('100AcreWoods', 'treasureContainer', chestsHAW);
    }
    else if (selection.value === 'trinities') {
        document.querySelector('#collectionType').textContent = trinitySet.title;
        document.querySelector("#collectionType").hidden = false;
        document.querySelector('#explanation').textContent = trinitySet.explanation;
        document.querySelector("#explanation").hidden = false;
        document.querySelector('#important').textContent = trinitySet.importantInfo;
        document.querySelector("#important").hidden = false;
        startWorld.hidden = true;
        world.forEach(div => div.hidden = false);
        worldAlt.hidden = false;
        worldEnd.hidden = true;
        worldBook.hidden = true;
        treasure.forEach(div => div.hidden = true);
        trinity.forEach(div => div.hidden = false);
        puppy.forEach(div => div.hidden = true);

        renderTrinity('traverseTown', 'trinityContainer', trinitysTT)
    }
    else if (selection.value === 'puppies') {
        document.querySelector('#collectionType').textContent = puppySet.title;
        document.querySelector("#collectionType").hidden = false;
        document.querySelector('#explanation').textContent = puppySet.explanation;
        document.querySelector("#explanation").hidden = false;
        document.querySelector('#important').textContent = puppySet.importantInfo;
        document.querySelector("#important").hidden = false;
        startWorld.hidden = true;
        world.forEach(div => div.hidden = false);
        worldAlt.hidden = true;
        worldEnd.hidden = true;
        worldBook.hidden = true;
        treasure.forEach(div => div.hidden = true);
        trinity.forEach(div => div.hidden = true);
        puppy.forEach(div => div.hidden = false);

        renderPuppy('traverseTown', 'puppyContainer', puppiesTT)
    }
    else {
        document.querySelector('#collectionType').textContent = ""; 
        document.querySelector('#explanation').textContent = "";
        document.querySelector('#important').textContent = "";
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

gallery.addEventListener("click", function(event) {
    console.log(event)

    dialogImage.src = event.target.src.replace('-sm', '-full');

    dialog.showModal();
});

closeButton.addEventListener('click', () => {
    dialog.close();
});

dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
        dialog.close();
    }
});

function renderTreasure(world, catagoryClass, chest) {
    const sectionList = document.querySelector(
        `[data-world="${world}"] .${catagoryClass} #detailList`
    );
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
        <div id="gridImage"><img class="screenshot" src="${chest.image}" alt="${chest.imgAlt}"></div>
    `).join('');
}

function renderTrinity(world, catagoryClass, trinities) {
    const sectionList = document.querySelector(
        `[data-world="${world}"] .${catagoryClass} #detailList`
    );
    if (!sectionList) return;

    sectionList.innerHTML = trinities.map(trinities => `
        <div id="gridImage">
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
        <div id="gridImage"><img class="screenshot" src="${trinities.image}" alt="${trinities.imgAlt}"></div>
    `).join('');
}

function renderPuppy(world, catagoryClass, puppies) {
    const sectionList = document.querySelector(
        `[data-world="${world}"] .${catagoryClass} #detailList`
    );
    if (!sectionList) return;

    sectionList.innerHTML = puppies.map(puppies => `
        <div id="gridElement"><p class="puppy">${puppies.numbers}</p></div>
        <div id="gridElement">
            <p id="area" class="puppy">${puppies.area}</p>
        </div>
        <div id="gridElement">
            <p id="location" class="info">${puppies.location}</p>
        </div>
        <div id="gridImage"><img class="screenshot" src="${puppies.image}" alt="${puppies.imgAlt}"></div>
    `).join('');
}