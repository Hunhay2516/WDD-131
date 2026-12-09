// grab the menu button html button and save to a variable
let menuButton = document.querySelector('.menu-btn');
let navLinks = document.querySelector('nav');

// add event listener to menuButton
// anonymous or nameless function

menuButton.addEventListener("click", function () {
    // grab a reference to the nav
    // toggle menu styles when clicked
    navLinks.classList.toggle('open');
    menuButton.classList.toggle('open');
});