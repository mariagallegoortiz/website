/* ==========================================================================
   Academic Personal Website — Script
   Highlights the current page in the navigation bar.
   ========================================================================== */

(function () {
    "use strict";

    var path = window.location.pathname.split("/").pop() || "index.html";
    var links = document.querySelectorAll("nav a");

    for (var i = 0; i < links.length; i++) {
        var href = links[i].getAttribute("href");
        if (href === path) {
            links[i].classList.add("active");
        }
    }
})();
