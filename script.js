/*=========================================================
                    AUDRY INFRA
                    MAIN SCRIPT
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*=========================================
                HERO SLIDER
    =========================================*/

    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");

    let currentSlide = 0;
    let sliderInterval;

    function showSlide(index) {

        slides.forEach(slide => slide.classList.remove("active"));
        dots.forEach(dot => dot.classList.remove("active"));

        if (slides[index]) {
            slides[index].classList.add("active");
        }

        if (dots[index]) {
            dots[index].classList.add("active");
        }

    }

    function nextSlide() {

        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        showSlide(currentSlide);

    }

    if (slides.length && dots.length) {

        showSlide(0);

        sliderInterval = setInterval(nextSlide, 5000);

        dots.forEach((dot, index) => {

            dot.addEventListener("click", () => {

                currentSlide = index;

                showSlide(currentSlide);

                clearInterval(sliderInterval);

                sliderInterval = setInterval(nextSlide, 5000);

            });

        });

    }

    /*=========================================
                STICKY HEADER
    =========================================*/

    const header = document.getElementById("header");

    if (header) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 80) {

                header.classList.add("sticky");

            } else {

                header.classList.remove("sticky");

            }

        });

    }

    /*=========================================
            ABOUT SCROLL ANIMATION
    =========================================*/

    const aboutSection = document.querySelector(".about");

    if (aboutSection) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        }, {
            threshold: 0.25
        });

        observer.observe(aboutSection);

    }

    /*=========================================
            CONTACT FORM TO WHATSAPP
    =========================================*/

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const message = document.getElementById("message").value.trim();

            const whatsappNumber = "918408824849";

            if (
                name === "" ||
                email === "" ||
                phone === "" ||
                message === ""
            ) {

                alert("Please fill all fields");

                return;

            }

            const text =
`AUDRY INFRA - NEW ENQUIRY

--------------------------------

Name    : ${name}
Email   : ${email}
Phone   : ${phone}

Message:
${message}

--------------------------------

Submitted from the website`;

            const url =
                `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

            window.open(url, "_blank");

            contactForm.reset();

        });

    }

}); // END OF DOMContentLoaded


/*=========================================
            GMAIL FUNCTION
=========================================*/

function sendGmail() {

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let phone = document.getElementById("phone").value.trim();

    let message = document.getElementById("message").value.trim();

    if (
        name === "" ||
        email === "" ||
        phone === "" ||
        message === ""
    ) {

        alert("Please fill all fields");

        return;

    }

    let receiver = "pratiknarvekar.aipl@gmail.com";

    let subject = "New Website Enquiry";

    let body =
`AUDRY INFRA - NEW ENQUIRY

--------------------------------

Name:
${name}

Email:
${email}

Phone:
${phone}

Message:
${message}

--------------------------------

Submitted from the website`;

    let gmailURL =
        "https://mail.google.com/mail/?view=cm&fs=1&to=" +
        receiver +
        "&su=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

    window.open(gmailURL, "_blank");

}
/*=========================================================
                    PART 2
=========================================================*/


/*=========================================
                LOADER
=========================================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (!loader) return;

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

        setTimeout(() => {

            loader.style.display = "none";

        }, 800);

    }, 2000);

});


/*=========================================
                LEAFLET MAP
=========================================*/

if (typeof L !== "undefined") {

    const mapElement = document.getElementById("map");

    if (mapElement) {

        // Vasco da Gama, Goa
        const latitude = 15.3919;
        const longitude = 73.8156;

        const map = L.map("map").setView([latitude, longitude], 14);

        L.tileLayer(
            "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                maxZoom: 19,
                attribution: "&copy; OpenStreetMap contributors"
            }
        ).addTo(map);

        L.marker([latitude, longitude])
            .addTo(map)
            .bindPopup("<b>AUDRY INFRA</b><br>Our Location")
            .openPopup();

    }

}


/*=========================================
            PROJECT LIGHTBOX
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    const popupImages = document.querySelectorAll(".popup-image");

    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxTitle = document.getElementById("lightbox-title");
    const lightboxText = document.getElementById("lightbox-text");
    const closeBtn = document.querySelector(".close-lightbox");

    if (
        !popupImages.length ||
        !lightbox ||
        !lightboxImg ||
        !lightboxTitle ||
        !lightboxText ||
        !closeBtn
    ) {
        return;
    }

    popupImages.forEach(image => {

        image.addEventListener("click", () => {

            lightbox.classList.add("active");

            lightboxImg.src = image.src;

            lightboxTitle.textContent =
                image.dataset.title || "";

            lightboxText.textContent =
                image.dataset.description || "";

            document.body.style.overflow = "hidden";

        });

    });

    function closeLightbox() {

        lightbox.classList.remove("active");

        document.body.style.overflow = "auto";

    }

    closeBtn.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (e) => {

        if (e.target === lightbox) {

            closeLightbox();

        }

    });

    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape") {

            closeLightbox();

        }

    });

});


/*=========================================
            SMOOTH SCROLL TO CONTACT
=========================================*/

function scrollToContact() {

    const contactSection = document.getElementById("contact");

    if (!contactSection) return;

    contactSection.scrollIntoView({

        behavior: "smooth",
        block: "start"

    });

}


/*=========================================
                END OF FILE
=========================================*/