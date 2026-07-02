const coursePhrase =
    localStorage.getItem("course");
const instructor =
    localStorage.getItem("instructor");
const amountPhrase =
    localStorage.getItem("amount");
const status =
    localStorage.getItem("status");
let course = "";
let amount = "";

if (coursePhrase) {
    course = coursePhrase.split("Course:")[1].trim();
}

if (amountPhrase) {
    amount = amountPhrase.split("Fee:")[1].trim();
}

document.getElementById("userCourse").textContent =
    course;
document.getElementById("userInstructor").textContent =
    instructor;
document.getElementById("userAmount").textContent =
    amount;
document.getElementById("userStatus").textContent =
    status;