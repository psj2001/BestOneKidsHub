function initBestOneKidsHub() {
    var year = document.getElementById("copyright-year");
    if (year) {
        year.textContent = String(new Date().getFullYear());
    }

    var topButton = document.querySelector(".back-to-top");
    if (topButton) {
        var toggleTop = function () {
            topButton.classList.toggle("is-visible", window.scrollY > 320);
        };
        toggleTop();
        window.addEventListener("scroll", toggleTop, { passive: true });
        topButton.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    var photos = Array.prototype.slice.call(document.querySelectorAll(".hero-photo"));
    var photoIndex = 0;
    var photoTimer = null;

    var showPhoto = function (nextIndex) {
        if (!photos.length) {
            return;
        }
        photoIndex = (nextIndex + photos.length) % photos.length;
        photos.forEach(function (photo, index) {
            photo.classList.toggle("is-active", index === photoIndex);
        });
    };

    var queuePhoto = function () {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }
        window.clearInterval(photoTimer);
        photoTimer = window.setInterval(function () {
            showPhoto(photoIndex + 1);
        }, 6500);
    };

    document.querySelectorAll(".hero-arrow").forEach(function (button) {
        button.addEventListener("click", function () {
            showPhoto(photoIndex + (button.classList.contains("hero-arrow-next") ? 1 : -1));
            queuePhoto();
        });
    });
    queuePhoto();

    var collapse = document.getElementById("navbarNav");
    if (collapse) {
        collapse.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                if (collapse.classList.contains("show") && window.bootstrap) {
                    window.bootstrap.Collapse.getOrCreateInstance(collapse).hide();
                }
            });
        });
    }

    var form = document.getElementById("enquiry-form");
    if (form) {
        var status = document.getElementById("form-status");
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            if (!form.checkValidity()) {
                form.classList.add("was-validated");
                var invalid = form.querySelector(":invalid");
                if (invalid) {
                    invalid.focus();
                }
                if (status) {
                    status.textContent = "Please complete the highlighted fields before opening WhatsApp.";
                }
                return;
            }

            var data = new FormData(form);
            var message = [
                "Hello BestOneKidsHub, I would like to enquire about the centre.",
                "",
                "Parent name: " + data.get("parentName"),
                "Child name: " + data.get("childName"),
                "Child age: " + data.get("childAge"),
                "Phone: " + data.get("phone"),
                "Email: " + data.get("email"),
                "Message: " + data.get("message")
            ].join("\n");
            var url = "https://wa.me/971588297987?text=" + encodeURIComponent(message);

            if (status) {
                status.textContent = "WhatsApp is opening so you can send this enquiry. Nothing has been stored on this website.";
            }

            var opened = window.open(url, "_blank", "noopener,noreferrer");
            if (!opened && status) {
                status.textContent = "WhatsApp could not open automatically. Use the link below to send your enquiry. This demo does not submit the form to a server.";
                var link = document.createElement("a");
                link.href = url;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                link.textContent = "Open WhatsApp";
                status.appendChild(document.createElement("br"));
                status.appendChild(link);
            }
        });
    }

    var dialog = document.getElementById("lightbox");
    if (!dialog) {
        return;
    }

    var links = Array.prototype.slice.call(document.querySelectorAll("[data-gallery]"));
    var image = dialog.querySelector("img");
    var caption = dialog.querySelector("figcaption");
    var index = 0;

    var show = function (nextIndex) {
        if (!links.length) {
            return;
        }
        index = (nextIndex + links.length) % links.length;
        var link = links[index];
        var picture = link.querySelector("img");
        var alt = picture ? picture.getAttribute("alt") || "" : "";
        image.src = link.getAttribute("href");
        image.alt = alt;
        caption.textContent = link.getAttribute("data-caption") || alt;
        if (!dialog.open) {
            dialog.showModal();
        }
    };

    links.forEach(function (link, linkIndex) {
        link.addEventListener("click", function (event) {
            event.preventDefault();
            show(linkIndex);
        });
    });

    dialog.querySelector(".lightbox-close").addEventListener("click", function () {
        dialog.close();
    });
    dialog.querySelector(".lightbox-nav.prev").addEventListener("click", function () {
        show(index - 1);
    });
    dialog.querySelector(".lightbox-nav.next").addEventListener("click", function () {
        show(index + 1);
    });
    dialog.addEventListener("click", function (event) {
        if (event.target === dialog) {
            dialog.close();
        }
    });
    document.addEventListener("keydown", function (event) {
        if (!dialog.open) {
            return;
        }
        if (event.key === "ArrowRight") {
            show(index + 1);
        }
        if (event.key === "ArrowLeft") {
            show(index - 1);
        }
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBestOneKidsHub);
} else {
    initBestOneKidsHub();
}
