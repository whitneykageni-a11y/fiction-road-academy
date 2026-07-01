const completeBtn =
    document.getElementById("completeBtn");

completeBtn.addEventListener("click", function() {

    localStorage.setItem(
        `${localStorage.getItem("currentUser")}_highway`,
        "done"
    );

});

window.addEventListener("DOMContentLoaded", function() {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
        console.error("No current user found in localStorage.");
        return;
    }
    const status = localStorage.getItem(`${localStorage.getItem("currentUser")}_highway`);

    if (!status) {
        localStorage.setItem(`${localStorage.getItem("currentUser")}_highway`, "in-progress");
    }

});