
let selectElem = document.querySelector('#theme-select');
let logo = document.querySelector('img');
let divBorder = document.querySelector('div')
let textLine = document.querySelector('hr')

selectElem.addEventListener('change', changeTheme);

function changeTheme() {
    let current = selectElem.value;
    if (current == 'dark') {
        // code for changes to colors and logo
        divBorder.style.borderColor = "white";
        document.body.style.backgroundColor = "black";
        textLine.style.backgroundColor = "white";
        document.body.style.color = "white";
        logo.src = "images/byui-logo-white.png";
    } else {
        // code for changes to colors and logo
        divBorder.style.borderColor = "black";
        document.body.style.backgroundColor = "white";
        textLine.style.backgroundColor = "black";
        document.body.style.color = "black";
        logo.src = "images/byui-logo-blue.webp";
    }
}