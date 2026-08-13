const noButton = document.getElementById("noButton");

noButton.addEventListener("mouseover", function () {
    noButton.style.position = "fixed";
    noButton.style.left = Math.random() * 90 + "vw";
    noButton.style.top = Math.random() * 90 + "vh";
});