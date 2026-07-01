console.log("intro.js loaded");
const completeBtn =
    document.getElementById("completeBtn");

completeBtn.addEventListener("click", function() {

    localStorage.setItem(
        `${localStorage.getItem("currentUser")}_intro`,
        "done"
    );

});

window.addEventListener("DOMContentLoaded", function() {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
        console.error("No current user found in localStorage.");
        return;
    }

    if (!localStorage.getItem(`${localStorage.getItem("currentUser")}_intro`)) {
        localStorage.setItem(`${localStorage.getItem("currentUser")}_intro`, "in-progress");
    }

    console.log("Saving intro as in-progress");

});