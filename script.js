let btn = document.querySelector("button");
let h3 = document.querySelector("h3");
let inner = document.querySelector(".inner");


btn.addEventListener("click", () => {

    let randomNum = Math.floor(Math.random() * 50) + 50;

    console.log(`Your file will be downloaded in ${(randomNum * 100) / 1000} seconds`);

    btn.style.pointerEvents = "none";

    let count = 0;

    let int = setInterval(() => {
        count++;

        h3.innerHTML = `${count}%`;
        inner.style.width = `${count}%`;

        if (count >= 100) {
            clearInterval(int);
            btn.innerHTML = "Downloaded";

            setTimeout(() => {
                h3.innerHTML = `0%`;
                inner.style.width = `0%`;
                btn.innerHTML = "Download";
                btn.style.pointerEvents = "auto";
            }, 3000);
        }

    }, randomNum);
});
