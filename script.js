window.addEventListener("DOMContentLoaded", domLoaded);

function domLoaded() {
    // for YOU ARE HERE message
    let currentPageLi = document.querySelector(`nav li[aria-current="page"]`);
    let currentPageLink = currentPageLi.firstElementChild;
    currentPageLink.style.color = `#808090`;
    currentPageLi.innerHTML += ` (YOU ARE HERE)`;
    
    // for figure section resize
    resizeFigureSections();
    window.addEventListener("resize", resizeFigureSections);

    // for random image
    let randomizeImageBtn = document.querySelector(`#randomizeImage`);
    if (randomizeImageBtn) {
        randomizeImage();
        randomizeImageBtn.addEventListener("click", randomizeImage);
    }
}

function resizeFigureSections() {
    let figureSections = document.querySelectorAll(`.figure-section`);
    figureSections.forEach(figureSection => {
        figureSection.style.height = `initial`;
        let figureImg = figureSection.querySelector(`.figure-image`);
        let minHeight = Math.max(figureImg.offsetHeight, figureSection.offsetHeight);
        // console.log(minHeight);
        figureSection.style.height = `${minHeight}px`;
    });
}

function randomizeImage() {
    let randomImage = document.querySelector(`#randomImage`);
    const imageSet = [`demo1.png`, `demo2.png`];
    randomImage.src = imageSet[Math.floor(Math.random() * imageSet.length)];
    // randomize width to between 25% and 75%
    let randomImageContainer = document.querySelector(`#randomImageContainer`);
    randomImageContainer.style.width = `${Math.floor(Math.random() * 50 + 25)}%`;
    // update info on page
    let randomImageSrc = document.querySelector(`#randomImageSrc`);
    randomImageSrc.innerHTML = String(randomImage.src).split('/').at(-1);
    let randomImageWidth = document.querySelector(`#randomImageWidth`);
    randomImageWidth.innerHTML = String(randomImageContainer.style.width);
}