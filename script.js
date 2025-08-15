(function () {
    "use strict";

    function onReady(callback) {
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", callback, { once: true });
        } else {
            callback();
        }
    }

    function getCurrentPage() {
        try {
            var path = window.location.pathname || "";
            var last = path.split("/").filter(Boolean).pop() || "index.html";
            // Handle file:// URLs where pathname can be empty or end with directory
            if (!/\.html?$/.test(last)) {
                last = "index.html";
            }
            return last.toLowerCase();
        } catch (e) {
            return "index.html";
        }
    }

    function setActiveLinks() {
        var current = getCurrentPage();
        var allLinks = Array.prototype.slice.call(document.querySelectorAll("header nav a, footer a"));
        allLinks.forEach(function (link) {
            try {
                var href = (link.getAttribute("href") || "").split("?")[0].split("#")[0];
                var file = href.split("/").pop();
                if (!file) return;
                if (file.toLowerCase() === current) {
                    link.classList.add("active");
                } else {
                    link.classList.remove("active");
                }
            } catch (_) {}
        });
    }

    function setYear() {
        var yearEl = document.getElementById("year");
        if (yearEl) {
            yearEl.textContent = String(new Date().getFullYear());
        }
    }

    function enableSmoothScroll() {
        var internalLinks = Array.prototype.slice.call(document.querySelectorAll('a[href^="#"]'));
        internalLinks.forEach(function (link) {
            link.addEventListener("click", function (e) {
                var targetId = link.getAttribute("href");
                if (!targetId || targetId === "#") return;
                var target = document.querySelector(targetId);
                if (!target) return;
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
                history.pushState(null, "", targetId);
            });
        });
    }

    function wireForms() {
        var forms = Array.prototype.slice.call(document.querySelectorAll("form.form"));
        forms.forEach(function (form) {
            form.addEventListener("submit", function (e) {
                e.preventDefault();
                try {
                    var formData = new FormData(form);
                    var name = (formData.get("name") || "").toString().trim();
                    alert((name ? ("Thank you, " + name + ". ") : "Thank you. ") + "We will get back to you shortly.");
                    form.reset();
                } catch (_) {
                    alert("Thank you. We will get back to you shortly.");
                }
            });
        });
    }

    onReady(function () {
        setYear();
        setActiveLinks();
        enableSmoothScroll();
        wireForms();
    });
})();

