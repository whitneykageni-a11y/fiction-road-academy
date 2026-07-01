const course =
    localStorage.getItem("course");
const instructor =
    localStorage.getItem("instructor");
const amount =
    localStorage.getItem("amount");
const status =
    localStorage.getItem("status");

document.getElementById("userCourse").textContent =
    course;
document.getElementById("userInstructor").textContent =
    instructor;
document.getElementById("userAmount").textContent =
    amount;
document.getElementById("userStatus").textContent =
    status;