const statuses = document.querySelectorAll(".status");
const bookingBtn = document.querySelectorAll(".bookingBtn");
const slot = document.querySelectorAll(".slot");

document.querySelectorAll(".bookingBtn").forEach(btn => {
    btn.addEventListener("click", function() {
        const driver = this.dataset.driver;
        const currentUser = localStorage.getItem("currentUser");

        if (!currentUser) {
            alert("Please log in first.");
            return;
        }


        const bookingKey = `${currentUser}_${driver}`;
        if (localStorage.getItem(bookingKey)) {
            alert("You already booked this driver.");
            return;
        }
        let slots = Number(localStorage.getItem(`${driver}_slots`));
        if (slots <= 0) {
            alert("No slots available.");
            return;

        }
        localStorage.setItem(bookingKey, "booked");
        slots--;

        const card = this.closest(".driver-card");
        const slotElement = card.querySelector(".slot");

        if (slots <= 0) {
            slotElement.textContent = "Fully Booked!";
        } else {
            slotElement.textContent = `Available Slots: ${slots}`;
        }
        const currentBookingInstructorElement = card.querySelector("h2");
        const currentBookingInstructor = currentBookingInstructorElement.textContent;
        localStorage.setItem("instructor", currentBookingInstructor);

        const currentBookingAmountElement = card.querySelector(".fee");
        const currentBookingAmount = currentBookingAmountElement.textContent;
        localStorage.setItem("amount", currentBookingAmount);

        const currentBookingCourseElement = card.querySelector(".course");
        const currentBookingCourse = currentBookingCourseElement.textContent;
        localStorage.setItem("course", currentBookingCourse);

        const currentBookingStatus = "pending";
        localStorage.setItem("status", currentBookingStatus);

        localStorage.setItem(`${driver}_slots`, slots);
        alert("Booking successful!");


    })

});
document.querySelectorAll(".driver-card").forEach(card => {

            const driver =
                card.querySelector(".bookingBtn").dataset.driver;

            const slotElement =
                card.querySelector(".slot");

            const slots =
                Number(localStorage.getItem(`${driver}_slots`) || 5);



            if (slots <= 0) {
                slotElement.textContent = "Fully Booked!";
            } else {
                slotElement.textContent = `Available Slots: ${localStorage.getItem(`${driver}_slots`)}`;
    }

});

const drivers = [
    "doe",
    "smith",
    "mwangi",
    "wanjiku",
    "otieno"
];
let count = 0;

drivers.forEach(driver => {
    if (!localStorage.getItem(`${driver}_slots`)){
        localStorage.setItem(`${driver}_slots`,5);
    }
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
        return;
    }
    if (localStorage.getItem(`${currentUser}_${driver}`) === "booked") {
        count++;
    }

});
const courseFilter = document.getElementById("courseFilter");
const locationFilter = document.getElementById("locationFilter");
const vehicleFilter = document.getElementById("vehicleTypeFilter");
function filterDrivers(){
    const selectedCourse=courseFilter.value;
    const selectedLocation=locationFilter.value;
    const selectedVehicle=vehicleFilter.value;
    const noResults = document.getElementById("noResults");
    let count=0;

    document.querySelectorAll("section").forEach(sect=>{
        const course=sect.dataset.course;
        const location=sect.dataset.location;
        const vehicle=sect.dataset.vehicle;

        if(
            (selectedCourse==="all"||selectedCourse===course)&&
            (selectedLocation==="all"||selectedLocation===location)&&
            (selectedVehicle==="all"||selectedVehicle===vehicle)
        ){
            sect.style.display="block";
            count++;
        } else{
            sect.style.display="none";
        }
        console.log({
            selectedCourse,
            course,
            selectedLocation,
            location,
            selectedVehicle,
            vehicle
        });
    })
    if(count===0){
        noResults.classList.remove("hidden");
    } else {
        noResults.classList.add("hidden");
    }
    console.log("Filter ran");
};
courseFilter.addEventListener("change",function(){
    filterDrivers();
});
locationFilter.addEventListener("change",function(){
    filterDrivers();
});
vehicleFilter.addEventListener("change",function(){
    filterDrivers();
});