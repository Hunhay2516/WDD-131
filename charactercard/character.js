let sans = {
    img: "images/Sans.png",
    name: "Sans",
    class: "Skeleton",
    level: 1,
    health: 23,

    attacked: function() {
        if (this.health !== 0) {
            this.health -= 1;
        }
    },

    levelUp: function() {
        this.level += 1;
    }
};

let hardmodeSans =  {
    img: "images/Hard Mode.png",
    name: "Hardemode Sans",
    class: "Skeleton",
    level: 5,
    health: 23,

    attacked: function() {
        if (this.health !== 0) {
            this.health -= 1
        }
    },

    levelUp: function() {
        this.level += 1
    }
};

let genoSans =  {
    img: "images/Geno Sans.png",
    name: "Geno Sans",
    class: "Skeleton",
    level: 10,
    health: 46,

    attacked: function() {
        if (this.health !== 0) {
            this.health -= 1
        }
    },

    levelUp: function() {
        this.level += 1
    }
};

let wikiSans =  {
    img: "images/Wiki Sans2.png",
    name: "Wiki Sans",
    class: "Unknown",
    level: 999,
    health: 999,

    attacked: function() {
        if (this.health !== 0) {
            this.health -= 1
        }
        if (this.health < 900) {
            this.img = "images/Wiki Sans.png"
        }
    },

    levelUp: function() {
        this.level += 1
    }


};

let charNum = 1;

let currentChar = sans;

function renderCharacter() {
    
    document.querySelector('#charImage').src = currentChar.img;

    document.querySelector('#charName').textContent = currentChar.name;

    document.querySelector('#charClass').textContent = `Class: ${currentChar.class}`;

    document.querySelector('#charLevel').textContent = `Level: ${currentChar.level}`;

    document.querySelector('#charHealth').textContent = `Health: ${currentChar.health}`;
}

renderCharacter();

document.querySelector('#attacked').addEventListener("click", () => {
    currentChar.attacked();
    renderCharacter();
});

document.querySelector('#levelUp').addEventListener("click", () => {
    currentChar.levelUp();
    renderCharacter();
});

document.querySelector('#changeChar').addEventListener("click", () => {
    charNum += 1;

    if (charNum > 4) {
        charNum = 1;
    }

    if (charNum === 1){
        currentChar = sans;
    }
    else if (charNum === 2) {
        currentChar = hardmodeSans;
    }
    else if (charNum === 3) {
        currentChar = genoSans;
    }
    else if (charNum === 4) {
        currentChar = wikiSans;
    }

    renderCharacter();
});