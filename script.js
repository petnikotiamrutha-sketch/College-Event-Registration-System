
const registrationForm = document.getElementById("registrationForm");

let students = JSON.parse(localStorage.getItem("students")) || [];

function displayStudents() {
    const studentList = document.getElementById("studentList");

    studentList.innerHTML = "";

    students.forEach(function(student) {
        let row = document.createElement("tr");

        [student.name, student.roll, student.department, student.event]
            .forEach(function(value) {
                let cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

        studentList.appendChild(row);
    });
}

function selectEvent(eventName) {
    document.getElementById("event").value = eventName;

    document.getElementById("register").scrollIntoView({
        behavior: "smooth"
    });
}

registrationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let roll = document.getElementById("roll").value.trim();
    let department = document.getElementById("department").value;
    let eventName = document.getElementById("event").value;

    if (!name || !email || !roll || !department || !eventName) {
        alert("Please fill all the fields!");
        return;
    }

    const alreadyRegistered = students.some(function(student) {
        return student.roll.toLowerCase() === roll.toLowerCase()
            && student.event === eventName;
    });

    if (alreadyRegistered) {
        alert("You have already registered for this event!");
        return;
    }

    let student = {
        name: name,
        email: email,
        roll: roll,
        department: department,
        event: eventName
    };

    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    document.getElementById("message").textContent =
        "Registration Successful! Welcome, " + name + "!";

    registrationForm.reset();

    displayStudents();
});

displayStudents();
