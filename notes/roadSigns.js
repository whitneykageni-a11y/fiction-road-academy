const completeBtn =
    document.getElementById("completeBtn");

completeBtn.addEventListener("click", function() {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
        console.error("No current user found in localStorage.");
        return;
    }

    localStorage.setItem(
        `${localStorage.getItem("currentUser")}_roadSigns`,
        "done"
    );

});
window.addEventListener("DOMContentLoaded", function() {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
        console.error("No current user found in localStorage.");
        return;
    }
    const status = localStorage.getItem(`${currentUser}_roadSigns`);

    if (!status) {
        localStorage.setItem(`${currentUser}_roadSigns`, "in-progress");
    }

});