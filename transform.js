var img = document.getElementById('img');

document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") {
        img.style.marginLeft = "30vw"
    }

    else if (e.key === "ArrowLeft") {
        img.style.marginRight = "30vw"
    }

    else if (e.key === "ArrowUp") {
        img.style.marginTop = "-30vw"
    }

    else if (e.key === "ArrowDown") {
        img.style.marginTop = "23vw"
    }
})