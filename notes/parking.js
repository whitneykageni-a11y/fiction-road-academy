const completeBtn =
    document.getElementById("completeBtn");

completeBtn.addEventListener("click", function() {

    localStorage.setItem(
        `${localStorage.getItem("currentUser")}_parking`,
        "done"
    );

});

window.addEventListener("DOMContentLoaded", function() {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
        console.error("No current user found in localStorage.");
        return;
    }

    const status = localStorage.getItem(`${localStorage.getItem("currentUser")}_parking`);

    if (!status) {
        localStorage.setItem(`${localStorage.getItem("currentUser")}_parking`, "in-progress");
    }

});