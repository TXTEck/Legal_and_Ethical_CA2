
function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.style.display = "block";
}

function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.style.display = "none";
}


window.addEventListener("click", function (event) {
    const modals = document.querySelectorAll(".modal");
    modals.forEach((modal) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const links = document.querySelectorAll(".nav-links a[href]");

    links.forEach((link) => {
        const href = link.getAttribute("href");
        if (!href || href === "#") return;

        const cleanHref = href.replace("./", "");

        if (cleanHref === currentPage) {
            link.classList.add("active");
        }
    });
});
