const dobInput = document.getElementById("dob");
const calculateBtn = document.getElementById("calculateBtn");
const result = document.getElementById("result");
const resultBox = document.getElementById("resultBox");

function showResult(message, type) {
    result.textContent = message;
    resultBox.dataset.type = type;
    resultBox.classList.add("show");
}

function hideResult() {
    result.textContent = "";
    resultBox.classList.remove("show");
}

function calculateAge() {
    const dob = dobInput.value;

    if (!dob) {
        showResult("Please select your date of birth.", "error");
        return;
    }

    const birthdate = new Date(dob);
    const today = new Date();

    if (isNaN(birthdate.getTime())) {
        showResult("Please enter a valid date of birth.", "error");
        return;
    }

    if (birthdate > today) {
        showResult("Birth date cannot be in the future.", "error");
        return;
    }

    let age = today.getFullYear() - birthdate.getFullYear();
    const monthDiff = today.getMonth() - birthdate.getMonth();

    if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthdate.getDate())
    ) {
        age--;
    }

    showResult(`You are ${age} years old today 🎉`, "success");
}

calculateBtn.addEventListener("click", calculateAge);

dobInput.addEventListener("input", hideResult);

dobInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        calculateAge();
    }
});