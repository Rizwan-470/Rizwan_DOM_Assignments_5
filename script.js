// Task 1: Button Click Event
document.getElementById("btnClick").addEventListener("click", function () {
    alert("Button Clicked Successfully");
});


// Task 2: Change Text on Click
document.getElementById("changeTextBtn").addEventListener("click", function () {
    document.getElementById("textPara").innerText = "Text Updated Successfully";
});


// Task 3: Background Color Change
document.getElementById("bgBtn").addEventListener("click", function () {
    document.body.style.backgroundColor = "lightblue";
});


// Task 4: Input Event (Live Typing)
document.getElementById("liveInput").addEventListener("input", function () {
    document.getElementById("liveText").innerText = this.value;
});


// Task 5: Mouse Events
const box = document.getElementById("box");

box.addEventListener("mouseenter", function () {
    box.style.backgroundColor = "#6bbaba";
});

box.addEventListener("mouseleave", function () {
    box.style.backgroundColor = "orange";
});


// Task 6: Double Click Event
document.getElementById("doubleBtn").addEventListener("dblclick", function () {
    alert("Double Click Detected");
});