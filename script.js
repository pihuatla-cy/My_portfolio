// Smooth scroll highlight
document.addEventListener("scroll", function () {
    var sections = document.querySelectorAll("section");
    var navLinks = document.querySelectorAll("nav ul li a");
    var current = "";
    sections.forEach(function (section) {
        var sectionTop = section.offsetTop - 60;
        if (scrollY >= sectionTop) {
            current = section.getAttribute("id") || "";
        }
    });
    navLinks.forEach(function (link) {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#".concat(current)) {
            link.classList.add("active");
        }
    });
});