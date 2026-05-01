// PARALLAX EFFECT
window.addEventListener("scroll", function() {
    let hero = document.querySelector(".hero");
    let scroll = window.scrollY;

    hero.style.backgroundPositionY = scroll * 0.5 + "px";
});
