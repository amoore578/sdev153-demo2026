// handle GET message on index.html

window.addEventListener("DOMContentLoaded", function() {
    const params = new URL(window.location.href).searchParams;
    const message = params.get("message").trim();
    if (message) {
        // append message as a paragraph to the second instance of .figure-section
        let section2 = document.getElementsByClassName("figure-section")[1];
        let newP = document.createElement('p');
        newP.style.color = `#11ee33`;
        newP.innerHTML = message;
        section2.appendChild(newP);
    }
});