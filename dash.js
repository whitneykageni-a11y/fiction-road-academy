window.addEventListener("DOMContentLoaded", function() {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
        console.error("No current user found in localStorage.");
        return;
    }
    const img = localStorage.getItem(`${currentUser}_profilePic`);
    const profilePic = document.getElementById("profilePic");

    if (profilePic && img) {
        profilePic.src = img;
    }
    const studName = document.getElementById("studName");
    if (studName) {
        studName.textContent = localStorage.getItem(`${currentUser}_name`);
    };

    const studEmail = document.getElementById("studEmail");
    if (studEmail) {
        studEmail.textContent = localStorage.getItem(`${currentUser}_email`);
    };



});
document.querySelectorAll(".completeBtn").forEach(btn => {
    btn.addEventListener("click", function() {
        const topic = this.dataset.topic;
        localStorage.setItem(`${localStorage.getItem("currentUser")}_${topic}`, "done");
    });
});

let topicCount = 0;

function updateStatus(topic) {
    const statusElement =
        document.getElementById(`${topic}Status`);

    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) return;

    const status =
        localStorage.getItem(`${currentUser}_${topic}`);

    if (!statusElement) return;

    if (status === "done") {
        statusElement.textContent =
            "🟢 Completed";
    } else if (status === "in-progress") {
        statusElement.textContent =
            "🟡 In Progress";
    } else {
        statusElement.textContent =
            "⚪ Not Started";
    }
}

const topics = [
    "intro",
    "roadSigns",
    "parking",
    "highway",
    "emergency"
];

topics.forEach(topic => {
    updateStatus(topic);
});

window.addEventListener("DOMContentLoaded", function() {
    topics.forEach(topic => {
        updateStatus(topic);
    });

});
const correctAnswers = {
    q1: "a",
    q2: "b",
    q3: "b",
    q4: "b",
    q5: "a",
    q6: "a",
    q7: "b",
    q8: "b",
    q9: "b",
    q10: "b"
};
let quizCount = 0;
const answeredQuestions = {};

function quizScore(questionNumber) {

    const questionName = `q${questionNumber}`;

    const selected = document.querySelector(
        `input[name="${questionName}"]:checked`
    );

    const result =
        document.getElementById(`${questionName}Result`);

    const finalScore =
        document.getElementById("finalScore");

    if (!selected) {
        result.textContent = "Please select an answer.";
        return;
    }

    // prevent double scoring
    if (answeredQuestions[questionName]) {
        return;
    }

    answeredQuestions[questionName] = true;

    if (selected.value === correctAnswers[questionName]) {
        quizCount++;
        result.textContent = "✔ Correct";
        result.style.color = "green";
    } else {
        result.textContent =
            `❌ Incorrect, Correct answer is ${correctAnswers[questionName].toUpperCase()}`;
        result.style.color = "red";
    }

    finalScore.textContent =
        `Your score is ${quizCount} out of 10`;

    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) return;
    if (quizCount === 10) {
        finalScore.textContent += " ⭐ Perfect Score!";
        localStorage.setItem(`${currentUser}_quizCompleted`, "true");
    }
};

document.querySelectorAll(".video-link").forEach(link => {
    link.addEventListener("click", function() {

        const video = this.dataset.video;
        const currentUser = localStorage.getItem("currentUser");
        if (!currentUser) {
            console.error("No current user found in localStorage.");
            return;
        }

        localStorage.setItem(`${currentUser}_${video}`, "watched");

        checkVideosCompleted();
    });
});

watchedCount = 0;
const videos = [
    "roadSignsVideo",
    "parkingVideo",
    "highwayVideo"
];

function checkVideosCompleted() {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) return;

    videos.forEach(video => {
        if (localStorage.getItem(`${currentUser}_${video}`) === "watched") {
            watchedCount++;
        }
    });

    if (watchedCount === videos.length) {
        localStorage.setItem(`${currentUser}_videosCompleted`, "true");
    } else {
        localStorage.removeItem(`${currentUser}_videosCompleted`);
    }
}


function getTopicCount() {
    let count = 0;

    const topics = [
        "intro",
        "roadSigns",
        "parking",
        "highway",
        "emergency"
    ];

    topics.forEach(topic => {
        const currentUser = localStorage.getItem("currentUser");
        if (!currentUser) return;
        if (localStorage.getItem(`${currentUser}_${topic}`) === "done") {
            count++;
        }
    });

    return count;
}

if (quizCount === 10) {
    localStorage.setItem(
        `${currentUser}_quizCompleted`,
        "true"
    );

    handleProgress();
}

if (watchedCount === videos.length) {
    localStorage.setItem(
        `${currentUser}_videosCompleted`,
        "true"
    );

    handleProgress();
}

function handleProgress() {

    const topicCount = getTopicCount();

    const progressDone = topicCount * 20;

    const currentUser =
        localStorage.getItem("currentUser");

    const progressBar =
        document.getElementById("progressBar");

    if (!progressBar) return;

    let stars = "";
    const quizDone =
        localStorage.getItem(`${localStorage.getItem("currentUser")}_quizCompleted`) === "true";



    const videosDone =
        localStorage.getItem(`${localStorage.getItem("currentUser")}_videosCompleted`) === "true";

    if (quizDone) stars += "⭐";
    if (videosDone) stars += "⭐";

    progressBar.style.width = `${progressDone}%`;
    progressBar.textContent = `${progressDone}% ${stars}`;
}
handleProgress();