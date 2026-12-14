// ⚔️ Kinora Website

console.log("⚔️ Kinora - Guardian of the Golden Dawn");

document.addEventListener("DOMContentLoaded", function () {
    console.log("Kinora website loaded successfully.");

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(button => {
        button.addEventListener("mouseenter", () => {
            button.style.transform = "translateY(-3px)";
        });

        button.addEventListener("mouseleave", () => {
            button.style.transform = "translateY(0)";
        });
    });
});
