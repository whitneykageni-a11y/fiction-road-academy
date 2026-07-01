const name = document.getElementById("name");
const nameInput = name.value;
const email = document.getElementById("email");
const emailInput = email.value;
const password = document.getElementById("password");
const passwordInput = password.value;
const strengthText = document.getElementById("strengthText");
const value = password.value;
const fileInput = document.getElementById("profileUpload");

function strengthTest() {
    password.addEventListener("input", function() {

        const value = password.value;

        strengthText.classList.remove("weak", "medium", "strong");
        password.classList.remove("weak", "medium", "strong");

        if (value.length < 4) {
            strengthText.textContent = "Weak password";
            password.classList.add("weak");
        } else if (value.length < 8) {
            strengthText.textContent = "Medium password";
            password.classList.add("medium");
        } else {
            strengthText.textContent = "Strong password";
            password.classList.add("strong");
        }
    });
}

name.addEventListener("input", function() {
    name.classList.remove("error");
});
email.addEventListener("input", function() {
    email.classList.remove("error");
});
password.addEventListener("input", function() {
    password.classList.remove("error");
});

function checkEmptyInputs() {
    let valid = true;

    name.classList.remove("error");
    email.classList.remove("error");
    password.classList.remove("error");

    if (!name.value) {
        name.classList.add("error");
        valid = false;
    }

    if (!email.value) {
        email.classList.add("error");
        valid = false;
    }

    if (!password.value) {
        password.classList.add("error");
        valid = false;
    }

    return valid;
};

fileInput.addEventListener("change", function() {
    const file = fileInput.files[0];
    const preview = document.getElementById("preview");

    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        const imageData = e.target.result;

        preview.src = imageData;
        preview.style.display = "block";

        localStorage.setItem(
            `${email.value}_profilePic`,
            imageData
        );
    };

    reader.readAsDataURL(file);
});


function handleLogin(event) {
    event.preventDefault();

    if (!checkEmptyInputs()) {
        return;
    }

    if (password.value.length < 8) {
        return;
    }

    localStorage.setItem("currentUser", email.value);
    localStorage.setItem(`${email.value}_name`, name.value);
    localStorage.setItem(`${email.value}_email`, email.value);
    localStorage.setItem("password", password.value);


    window.location.href = "dashboard.html";
}
strengthTest();