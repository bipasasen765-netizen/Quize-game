// loading screen

const loader = document.querySelector(".loader");
const loadingFill = document.querySelector(".loading-fill");
const percentText = document.querySelector(".percent");

let progress = 0;

const loadingInterval = setInterval(() => {

    progress++;

    // update percentage text
    percentText.innerText = progress + "%";

    // update loading bar width
    loadingFill.style.width = progress + "%";

    // loading complete
    if(progress >= 100){

        clearInterval(loadingInterval);

        // little delay for smooth effect
        setTimeout(() => {

            loader.style.opacity = "0";

            loader.style.transition = "0.6s";

            setTimeout(() => {

                loader.style.display = "none";

            },600);

        },500);
    }

},40);