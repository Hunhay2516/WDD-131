

// JavaScript object
const aCourse = {
    name: "Dynamic Web Fundamentals",
    code: "WDD131",
    credits: 2,

    sections: [
        {
            sectionNum: 1,
            roomNum: "STC 353",
            enrolled: 26,
            days: "TTh",
            instructor: "Bro T"
        },
        {
            sectionNum: 2,
            roomNum: "STC 353",
            enrolled: 9,
            days: "MWF",
            instructor: "Brother Warner"
        }
    ],

    // Object method for updating enrollment
    enrolled: function(sectionNumber) {
        this.sections.forEach(section => {
            if (section.sectionNum === sectionNumber) {
                section.enrolled += 1;
            }
        });
    }
};

// Generate an HTML table row
function sectionTemplate(section) {
    return `<tr>
        <td>${section.sectionNum}</td>
        <td>${section.roomNum}</td>
        <td>${section.enrolled}</td>
        <td>${section.days}</td>
        <td>${section.instructor}</td>
    </tr>`;
}

// Render all sections
function renderSections(sections) {
    const html = sections.map(sectionTemplate);
    document.querySelector("#sections").innerHTML = html.join("");
}

// Populate the headings
document.querySelector("#courseName").textContent = aCourse.name;
document.querySelector("#courseCode").textContent = aCourse.code;

// Initially render the table
renderSections(aCourse.sections);

// Event listener
document.querySelector("#enrollStudent").addEventListener("click", () => {
    let sectionNumber = Number(
        document.querySelector("#sectionNumber").value
    );

    // Update the object's data
    aCourse.enrolled(sectionNumber);

    // Update the webpage
    renderSections(aCourse.sections);
});
