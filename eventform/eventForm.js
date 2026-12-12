
const form = document.querySelector('#eventForm');
const type = document.querySelector('#type');
const studentId = document.querySelector('#studentId');
const accessCode = document.querySelector('#accessCode');
const ID = document.querySelector('#ID');
const code = document.querySelector('#code');
const output = document.querySelector('#output');

type.addEventListener("change", function() {
    if (type.value === 'student') {
        studentId.hidden = false;
        accessCode.hidden = true;
    }
    else if (type.value === 'guest') {
        studentId.hidden = true;
        accessCode.hidden = false;
    }
    else {
        studentId.hidden = true;
        accessCode.hidden = true;
    }
});

function isPastDate(value) {
    const today = new Date();
    const chosen = new Date(value);
    return chosen < today;
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    output.textContent = "";

    const firstName = form.firstName.value.trim();
    const lastName = form.lastName.value.trim();
    // const email = form.email.value.trim();
    // const type = form.type.value;
    const eventDate = form.eventDate.value;
    
    if (type.value === "student" && ID.value.length < 9) {
        output.textContent = "Student I# must be 9 digits";
        return;
    }

    if (type.value === "guest" && code.value !== "EVENT131") {
        output.textContent = "Please enter a proper access code";
        return;
    }

    if (isPastDate(eventDate)) {
        output.textContent = "Please choose a later date.";
        return;
    }

    output.innerHTML = `
        <p>${firstName} ${lastName}</p>
        <p>${type.value}</p>
        <p>${eventDate}</p>
        `;

    form.reset();
});