const chmurki = document.querySelectorAll(".chmurki");
const glowneZdjecie = document.getElementById("zdjecie");
const tytuly = document.querySelectorAll("h4");
const wojna = document.getElementById("wojna");
const powieksz = document.getElementById("caly");

function toggle(element) {
    if (element.style.display == "block")
        element.style.display = "none";
    else {
        element.style.display = "block";
    }
}

tytuly.forEach(tytul => {
    tytul.addEventListener('click', function () {
        const obok = this.nextElementSibling; //nextSibling < nextElementSibling
        toggle(obok);
    });
});

glowneZdjecie.addEventListener('click', function () {
    toggle(powieksz);
});

powieksz.addEventListener('click', function () {
    toggle(this);
});

document.getElementById("centrum").addEventListener('click', function () {
    if (this.classList.length) {
        this.classList.remove("animacja");
    } else {
        this.classList.add("animacja");
    }
    chmurki.forEach(chmury => {
        toggle(chmury);
        toggle(glowneZdjecie);
        if (wojna.style.display == "block")
            wojna.style.display = "none";

        if (powieksz.style.display == "block")
            powieksz.style.display = "none";
    });
});

