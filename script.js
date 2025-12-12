let cards = document.querySelectorAll(".card");

cards.forEach(function (card) {
    let img = card.querySelector("img");
    let love = card.querySelector(".love");

    img.addEventListener("dblclick", function () {
        // console.log("hello");
        love.style.opacity = 1;
        love.style.transform = "translate(-50%,-50%) scale(1) rotate(0deg)";


        setTimeout(function () {
            love.style.transform = "translate(-50%,-300%) scale(1) rotate(90deg)";
        }, 600)
        setTimeout(function () {
            love.style.opacity = 0;
        }, 800)
        setTimeout(function () {
            love.style.transform = "translate(-50%,-50%) scale(0) rotate(-90deg)";
        }, 1000)
    });
})

