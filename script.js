const display = document.getElementById("display");

function append(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }

    // Show video overlay
    const overlay = document.getElementById("videoOverlay");
    overlay.style.display = "flex";

    // Play video with sound
    const video = document.getElementById("prankVideo");
    video.play().catch(error => console.log("Video failed to play:", error));
}