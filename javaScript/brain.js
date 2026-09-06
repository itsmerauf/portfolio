const clickSound = new Audio("./style/sounds/click.mp3");

    document.querySelectorAll("a").forEach(link => {
       link.addEventListener("click", () => {
        clickSound.currentTime = 0;
        clickSound.play();
    });
});

const currentPage = window.location.pathname.split("/").pop();


