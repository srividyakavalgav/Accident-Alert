// ===== LOGIN & REGISTER =====

function register() {
    let user = document.getElementById("newUser").value;
    let pass = document.getElementById("newPass").value;

    localStorage.setItem("user", user);
    localStorage.setItem("pass", pass);

    alert("Registered Successfully!");
    window.location.href = "index.html";
}

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    let storedUser = localStorage.getItem("user");
    let storedPass = localStorage.getItem("pass");

    if (user === storedUser && pass === storedPass) {
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid Credentials");
    }
}

function logout() {
    window.location.href = "index.html";
}

// ===== ACCIDENT ALERT SYSTEM =====

let recognition;
let alertTriggered = false;

function startListening() {
    const status = document.getElementById("status");

    recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.continuous = true;

    recognition.onstart = () => {
        status.innerText = "Listening...";
    };

    recognition.onresult = (event) => {
        let text = event.results[event.results.length - 1][0].transcript.toLowerCase();

        if (text.includes("help") || text.includes("accident") || text.includes("save me")) {
            if (!alertTriggered) {
                alertTriggered = true;
                status.innerText = "Emergency detected!";
               