var html = document.documentElement;

var saved = localStorage.getItem("theme");
if (saved) {
    html.setAttribute("data-theme", saved);
}

document.getElementById("themeBtn").onclick = function (e) {
    e.preventDefault();

    var now = html.getAttribute("data-theme");
    var next = "light";
    if (now === "light") {
        next = "root";
    }

    html.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
};
