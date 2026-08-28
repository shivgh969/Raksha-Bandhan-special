document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       BASIC SETTINGS
    ===================================================== */

    var settings = JSON.parse(
        localStorage.getItem("rakshaSettings") || "null"
    ) || {
        sisterName: "Khushi",
        myName: "Shivam",
        welcome: "Someone secretly created a tiny digital world just for you...",
        letter:
            "Dear Khushi 💖\n\n" +
            "May you always keep smiling, keep shining and keep being wonderfully you. " +
            "Happy Raksha Bandhan! 🎀",
        photos: [],
        music: "",
        volume: 0.65
    };

    var currentPage = 1;

    var pages = document.querySelectorAll(".page");
    var progressText = document.getElementById("progressText");
    var progressBar = document.getElementById("progressBar");


    /* =====================================================
       PAGE SYSTEM
    ===================================================== */

    function showPage(number) {

        if (number < 1 || number > pages.length) {
            return;
        }

        pages.forEach(function (page) {
            page.classList.remove("active");
        });

        var target = document.querySelector(
            '.page[data-page="' + number + '"]'
        );

        if (!target) {
            return;
        }

        target.classList.add("active");

        currentPage = number;

        updateProgress();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    function updateProgress() {

        if (progressText) {
            progressText.textContent =
                "Surprise " + currentPage + " / " + pages.length;
        }

        if (progressBar) {

            var percentage =
                (currentPage / pages.length) * 100;

            progressBar.style.width =
                percentage + "%";
        }
    }


    /* =====================================================
       ALL NEXT BUTTONS
    ===================================================== */

    document.querySelectorAll(".nextPage").forEach(function (button) {

        button.addEventListener("click", function () {

            showPage(currentPage + 1);

        });

    });


    /* =====================================================
       QUIZ
    ===================================================== */

    document.querySelectorAll(".quiz-option").forEach(function (button) {

        button.addEventListener("click", function () {

            var card =
                button.closest(".quiz-card");

            var result =
                card
                    ? card.querySelector(".quiz-result")
                    : null;

            if (result) {

                var messages = [
                    "Hmm... interesting answer! 😂",
                    "Answer accepted! 😌",
                    "The imaginary family database has recorded this! 🚨",
                    "Very suspicious answer! 😂",
                    "Okay okay, accepted! 💖"
                ];

                result.textContent =
                    messages[
                        Math.floor(
                            Math.random() * messages.length
                        )
                    ];
            }

            var next =
                Number(button.getAttribute("data-next"));

            if (next) {

                setTimeout(function () {
                    showPage(next);
                }, 700);

            }

        });

    });


    /* =====================================================
       SECRET LETTER
    ===================================================== */

    var envelope =
        document.getElementById("envelopeButton");

    var letterContent =
        document.getElementById("letterContent");

    var letterText =
        document.getElementById("letterText");

    if (envelope) {

        envelope.addEventListener("click", function () {

            if (letterContent) {
                letterContent.classList.add("show");
            }

            if (letterText) {
                letterText.textContent =
                    settings.letter;
            }

        });

    }


    /* =====================================================
       PHOTO VIEWER
    ===================================================== */

    var photoViewer =
        document.getElementById("photoViewer");

    var photoNumber =
        document.getElementById("photoNumber");

    var photoTotal =
        document.getElementById("photoTotal");

    var photoCaption =
        document.getElementById("photoCaption");

    var photoIndex = 0;


    function loadPhoto() {

        var photos = settings.photos || [];

        if (photoTotal) {
            photoTotal.textContent =
                photos.length;
        }

        if (photos.length === 0) {

            if (photoViewer) {

                photoViewer.innerHTML =
                    '<div class="photo-placeholder">' +
                    '📸' +
                    '<small>Add photos from Admin Panel</small>' +
                    '</div>';

            }

            if (photoNumber) {
                photoNumber.textContent = "0";
            }

            return;
        }


        if (photoIndex >= photos.length) {
            photoIndex = 0;
        }


        if (photoViewer) {

            photoViewer.innerHTML = "";

            var image =
                document.createElement("img");

            image.src =
                photos[photoIndex];

            image.alt =
                "Special photo";

            image.onerror = function () {

                photoViewer.innerHTML =
                    '<div class="photo-placeholder">' +
                    '❌' +
                    '<small>Photo could not be loaded</small>' +
                    '</div>';

            };

            photoViewer.appendChild(image);
        }


        if (photoNumber) {
            photoNumber.textContent =
                photoIndex + 1;
        }

        if (photoCaption) {
            photoCaption.textContent =
                "A special photo for a special sister 💖";
        }
    }


    if (photoViewer) {

        photoViewer.addEventListener("click", function () {

            if (!settings.photos ||
                settings.photos.length === 0) {
                return;
            }

            photoIndex++;

            if (
                photoIndex >=
                settings.photos.length
            ) {
                photoIndex = 0;
            }

            loadPhoto();

        });

    }


    loadPhoto();


    /* =====================================================
       GIFTS
    ===================================================== */

    var giftMessage =
        document.getElementById("giftMessage");

    document.querySelectorAll(".gift").forEach(function (gift) {

        gift.addEventListener("click", function () {

            if (giftMessage) {

                giftMessage.textContent =
                    gift.getAttribute("data-message") ||
                    "Surprise unlocked! 🎁";

            }

        });

    });


    /* =====================================================
       MESSAGE BUBBLES
    ===================================================== */

    var bubbleMessage =
        document.getElementById("bubbleMessage");

    document
        .querySelectorAll(".message-bubbles button")
        .forEach(function (bubble) {

            bubble.addEventListener("click", function () {

                if (bubbleMessage) {

                    bubbleMessage.textContent =
                        bubble.getAttribute("data-message") ||
                        "💖 Surprise!";

                }

            });

        });


    /* =====================================================
       COMPLIMENT MACHINE
    ===================================================== */

    var complimentButton =
        document.getElementById("complimentButton");

    var complimentText =
        document.getElementById("complimentText");

    var compliments = [

        "You deserve lots of happiness! 💖",

        "Keep smiling, Khushi! 🌸",

        "You are officially a very special sister! 👑",

        "Your smile can make a day brighter. ✨",

        "Never stop being wonderfully you! 🦋",

        "Unlimited sister privileges unlocked! 😂",

        "Another reason to smile unlocked! 🎀"

    ];


    if (complimentButton) {

        complimentButton.addEventListener(
            "click",
            function () {

                if (complimentText) {

                    complimentText.textContent =
                        compliments[
                            Math.floor(
                                Math.random() *
                                compliments.length
                            )
                        ];

                }

            }
        );

    }


    /* =====================================================
       FINAL COUNTDOWN
    ===================================================== */

    var revealButton =
        document.getElementById("revealButton");

    var countdown =
        document.getElementById("countdown");

    var finalMessage =
        document.getElementById("finalMessage");

    var certificateButton =
        document.getElementById("certificateButton");


    if (revealButton) {

        revealButton.addEventListener(
            "click",
            function () {

                var number = 3;

                revealButton.disabled = true;

                if (countdown) {
                    countdown.textContent =
                        number;
                }


                var timer =
                    setInterval(function () {

                        number--;

                        if (countdown) {
                            countdown.textContent =
                                number;
                        }


                        if (number <= 0) {

                            clearInterval(timer);

                            if (countdown) {
                                countdown.textContent =
                                    "🎉";
                            }

                            if (finalMessage) {
                                finalMessage.classList.remove(
                                    "hidden"
                                );
                            }

                            if (certificateButton) {
                                certificateButton.classList.remove(
                                    "hidden"
                                );
                            }

                            makeConfetti();

                        }

                    }, 1000);

            }
        );

    }


    /* =====================================================
       CERTIFICATE BUTTON
    ===================================================== */

    if (certificateButton) {

        certificateButton.addEventListener(
            "click",
            function () {

                showPage(14);

            }
        );

    }


    /* =====================================================
       CERTIFICATE DATA
    ===================================================== */

    function updateCertificate() {

        var giver =
            document.getElementById("certificateGiver");

        var date =
            document.getElementById("certificateDate");

        if (giver) {
            giver.textContent =
                settings.myName || "Shivam";
        }

        if (date) {
            date.textContent =
                new Date().getFullYear();
        }
    }


    updateCertificate();


    /* =====================================================
       ADD DOWNLOAD BUTTON AUTOMATICALLY
    ===================================================== */

    var certificatePage =
        document.querySelector(
            '.page[data-page="15"]'
        );

    if (certificatePage) {

        var certificateButtons =
            certificatePage.querySelector(
                ".certificate-buttons"
            );

        if (certificateButtons &&
            !document.getElementById(
                "downloadCertificate"
            )) {

            var downloadButton =
                document.createElement("button");

            downloadButton.id =
                "downloadCertificate";

            downloadButton.className =
                "main-button";

            downloadButton.type =
                "button";

            downloadButton.textContent =
                "📥 DOWNLOAD CERTIFICATE";

            certificateButtons.insertBefore(
                downloadButton,
                certificateButtons.firstChild
            );

        }
    }


    /* =====================================================
       DOWNLOAD / SAVE CERTIFICATE
    ===================================================== */

    var downloadCertificate =
        document.getElementById(
            "downloadCertificate"
        );


    if (downloadCertificate) {

        downloadCertificate.addEventListener(
            "click",
            function () {

                downloadCertificateFile();

            }
        );

    }


    function downloadCertificateFile() {

        var certificate =
            document.querySelector(
                ".certificate"
            );

        if (!certificate) {

            alert(
                "Certificate नहीं मिला।"
            );

            return;
        }


        var certificateCopy =
            certificate.cloneNode(true);


        /*
         * Remove anything unwanted
         */

        var html =
            certificateCopy.outerHTML;


        var newWindow =
            window.open(
                "",
                "_blank"
            );


        if (!newWindow) {

            alert(
                "Browser में popup allow करें।"
            );

            return;
        }


        newWindow.document.open();


        newWindow.document.write(

            "<!DOCTYPE html>" +

            "<html>" +

            "<head>" +

            '<meta charset="UTF-8">' +

            "<title>" +
            "Raksha Bandhan Certificate" +
            "</title>" +

            "<style>" +

            "*{box-sizing:border-box;}" +

            "body{" +
            "margin:0;" +
            "padding:30px;" +
            "background:#f7f2ea;" +
            "font-family:Arial,sans-serif;" +
            "}" +

            ".certificate{" +
            "width:100%;" +
            "max-width:1000px;" +
            "margin:auto;" +
            "padding:70px 80px;" +
            "text-align:center;" +
            "position:relative;" +
            "background:linear-gradient(145deg,#fffef9,#fff7fb);" +
            "border:10px solid #e7bd65;" +
            "box-shadow:0 25px 70px rgba(80,50,50,.20);" +
            "overflow:hidden;" +
            "}" +

            ".certificate::before{" +
            "content:'';" +
            "position:absolute;" +
            "inset:12px;" +
            "border:2px solid #e8cf92;" +
            "border-radius:18px;" +
            "pointer-events:none;" +
            "}" +

            ".certificate-stars{" +
            "font-size:25px;" +
            "color:#d5a948;" +
            "}" +

            ".certificate-small{" +
            "margin-top:20px;" +
            "font-size:12px;" +
            "font-weight:900;" +
            "letter-spacing:4px;" +
            "color:#a47722;" +
            "}" +

            ".certificate h1{" +
            "margin:25px 0 10px;" +
            "font-family:Georgia,serif;" +
            "font-size:55px;" +
            "color:#51352e;" +
            "}" +

            ".certificate p{" +
            "color:#745f58;" +
            "line-height:1.6;" +
            "font-size:18px;" +
            "}" +

            ".certificate-name{" +
            "margin:20px 0;" +
            "font-family:Georgia,serif;" +
            "font-size:65px;" +
            "font-style:italic;" +
            "color:#8b4b67;" +
            "font-weight:700;" +
            "}" +

            ".certificate h2{" +
            "font-family:Georgia,serif;" +
            "font-size:35px;" +
            "color:#5b3931;" +
            "margin:15px 0;" +
            "}" +

            ".laurel{" +
            "color:#d4a43e;" +
            "font-size:30px;" +
            "letter-spacing:8px;" +
            "margin:25px;" +
            "}" +

            ".certificate-signatures{" +
            "display:flex;" +
            "justify-content:space-between;" +
            "gap:40px;" +
            "margin-top:50px;" +
            "padding:0 25px;" +
            "}" +

            ".certificate-signatures div{" +
            "display:flex;" +
            "flex-direction:column;" +
            "min-width:120px;" +
            "}" +

            ".certificate-signatures strong{" +
            "font-family:Georgia,serif;" +
            "font-size:19px;" +
            "border-top:1px solid #8c7770;" +
            "padding-top:8px;" +
            "}" +

            ".certificate-signatures small{" +
            "margin-top:5px;" +
            "color:#927c74;" +
            "}" +

            ".certificate-seal{" +
            "position:absolute;" +
            "right:7%;" +
            "bottom:9%;" +
            "width:85px;" +
            "height:85px;" +
            "border-radius:50%;" +
            "display:flex;" +
            "align-items:center;" +
            "justify-content:center;" +
            "flex-direction:column;" +
            "font-size:10px;" +
            "font-weight:1000;" +
            "color:#8d681c;" +
            "border:4px double #d4a43e;" +
            "background:#fff9dc;" +
            "}" +

            "@media(max-width:600px){" +

            "body{padding:10px;}" +

            ".certificate{" +
            "padding:45px 20px;" +
            "border-width:6px;" +
            "}" +

            ".certificate h1{" +
            "font-size:38px;" +
            "}" +

            ".certificate-name{" +
            "font-size:45px;" +
            "}" +

            ".certificate h2{" +
            "font-size:25px;" +
            "}" +

            ".certificate-signatures{" +
            "gap:15px;" +
            "padding:0;" +
            "}" +

            ".certificate-seal{" +
            "position:relative;" +
            "right:auto;" +
            "bottom:auto;" +
            "margin:25px auto 0;" +
            "}" +

            "}" +

            "@media print{" +

            "body{" +
            "padding:0;" +
            "background:white;" +
            "}" +

            ".certificate{" +
            "box-shadow:none;" +
            "max-width:none;" +
            "min-height:100vh;" +
            "}" +

            "}" +

            "</style>" +

            "</head>" +

            "<body>" +

            html +

            "<script>" +

            "window.onload=function(){" +
            "setTimeout(function(){" +
            "window.print();" +
            "},500);" +
            "};" +

            "<\/script>" +

            "</body>" +

            "</html>"

        );


        newWindow.document.close();

    }


    /* =====================================================
       REPLAY
    ===================================================== */

    var replayButton =
        document.getElementById(
            "replayButton"
        );


    if (replayButton) {

        replayButton.addEventListener(
            "click",
            function () {

                photoIndex = 0;

                loadPhoto();

                showPage(1);

            }
        );

    }


    /* =====================================================
       MUSIC
    ===================================================== */

    var music =
        document.getElementById(
            "backgroundMusic"
        );

    var musicButton =
        document.getElementById(
            "musicButton"
        );


    function loadMusic() {

        if (!music) {
            return;
        }

        if (settings.music) {

            music.src =
                settings.music;

            music.volume =
                Number(settings.volume);

            music.load();

        }

    }


    if (musicButton) {

        musicButton.addEventListener(
            "click",
            function () {

                if (!music || !settings.music) {

                    alert(
                        "Admin Panel में पहले Music URL डालें 🎵"
                    );

                    return;
                }


                if (music.paused) {

                    music.play()
                        .then(function () {

                            musicButton.textContent =
                                "🔊";

                        })
                        .catch(function () {

                            alert(
                                "Music play नहीं हो पाया। URL check करें।"
                            );

                        });

                } else {

                    music.pause();

                    musicButton.textContent =
                        "🔇";

                }

            }
        );

    }


    loadMusic();


    /* =====================================================
       ADMIN PANEL
    ===================================================== */

    var secretAdminCorner =
        document.getElementById(
            "secretAdminCorner"
        );

    var adminModal =
        document.getElementById(
            "adminModal"
        );

    var closeAdmin =
        document.getElementById(
            "closeAdmin"
        );

    var adminLogin =
        document.getElementById(
            "adminLogin"
        );

    var adminDashboard =
        document.getElementById(
            "adminDashboard"
        );

    var adminPassword =
        document.getElementById(
            "adminPassword"
        );

    var adminLoginButton =
        document.getElementById(
            "adminLoginButton"
        );


    /* CHANGE PASSWORD HERE */

    var ADMIN_PASSWORD =
        "Shivam@123";


    if (secretAdminCorner) {

        secretAdminCorner.addEventListener(
            "click",
            function () {

                if (adminModal) {
                    adminModal.classList.remove(
                        "hidden"
                    );
                }

            }
        );

    }


    if (closeAdmin) {

        closeAdmin.addEventListener(
            "click",
            function () {

                if (adminModal) {
                    adminModal.classList.add(
                        "hidden"
                    );
                }

            }
        );

    }


    if (adminLoginButton) {

        adminLoginButton.addEventListener(
            "click",
            function () {

                if (
                    adminPassword &&
                    adminPassword.value ===
                    ADMIN_PASSWORD
                ) {

                    if (adminLogin) {
                        adminLogin.classList.add(
                            "hidden"
                        );
                    }

                    if (adminDashboard) {
                        adminDashboard.classList.remove(
                            "hidden"
                        );
                    }

                    loadAdminValues();

                } else {

                    alert(
                        "Wrong password ❌"
                    );

                }

            }
        );

    }


    /* =====================================================
       ADMIN INPUTS
    ===================================================== */

    var adminSisterName =
        document.getElementById(
            "adminSisterName"
        );

    var adminMyName =
        document.getElementById(
            "adminMyName"
        );

    var adminWelcome =
        document.getElementById(
            "adminWelcome"
        );

    var adminLetter =
        document.getElementById(
            "adminLetter"
        );

    var adminPhotos =
        document.getElementById(
            "adminPhotos"
        );

    var adminMusic =
        document.getElementById(
            "adminMusic"
        );

    var adminVolume =
        document.getElementById(
            "adminVolume"
        );


    function loadAdminValues() {

        if (adminSisterName) {
            adminSisterName.value =
                settings.sisterName;
        }

        if (adminMyName) {
            adminMyName.value =
                settings.myName;
        }

        if (adminWelcome) {
            adminWelcome.value =
                settings.welcome;
        }

        if (adminLetter) {
            adminLetter.value =
                settings.letter;
        }

        if (adminPhotos) {
            adminPhotos.value =
                (settings.photos || []).join("\n");
        }

        if (adminMusic) {
            adminMusic.value =
                settings.music;
        }

        if (adminVolume) {
            adminVolume.value =
                settings.volume;
        }

    }


    /* =====================================================
       SAVE ADMIN
    ===================================================== */

    var saveAdmin =
        document.getElementById(
            "saveAdmin"
        );


    if (saveAdmin) {

        saveAdmin.addEventListener(
            "click",
            function () {

                settings.sisterName =
                    adminSisterName
                        ? adminSisterName.value.trim()
                        : "Khushi";


                settings.myName =
                    adminMyName
                        ? adminMyName.value.trim()
                        : "Shivam";


                settings.welcome =
                    adminWelcome
                        ? adminWelcome.value.trim()
                        : "";


                settings.letter =
                    adminLetter
                        ? adminLetter.value.trim()
                        : "";


                /*
                   IMPORTANT:
                   Photos are separated by new lines.
                   No broken regular expression.
                */

                if (adminPhotos) {

                    settings.photos =
                        adminPhotos.value
                            .split("\n")
                            .map(function (url) {
                                return url.trim();
                            })
                            .filter(function (url) {
                                return url.length > 0;
                            });

                } else {

                    settings.photos = [];

                }


                settings.music =
                    adminMusic
                        ? adminMusic.value.trim()
                        : "";


                settings.volume =
                    adminVolume
                        ? Number(adminVolume.value)
                        : 0.65;


                localStorage.setItem(
                    "rakshaSettings",
                    JSON.stringify(settings)
                );


                applySettings();

                loadMusic();


                alert(
                    "Everything saved successfully! 💖"
                );

            }
        );

    }


    /* =====================================================
       RESET
    ===================================================== */

    var resetAdmin =
        document.getElementById(
            "resetAdmin"
        );


    if (resetAdmin) {

        resetAdmin.addEventListener(
            "click",
            function () {

                var confirmReset =
                    confirm(
                        "क्या आप सभी settings reset करना चाहते हैं?"
                    );


                if (!confirmReset) {
                    return;
                }


                localStorage.removeItem(
                    "rakshaSettings"
                );


                settings = {

                    sisterName: "Khushi",

                    myName: "Shivam",

                    welcome:
                        "Someone secretly created a tiny digital world just for you...",

                    letter:
                        "Dear Khushi 💖\n\n" +
                        "May you always keep smiling, keep shining and keep being wonderfully you. " +
                        "Happy Raksha Bandhan! 🎀",

                    photos: [],

                    music: "",

                    volume: 0.65

                };


                applySettings();

                loadAdminValues();

                loadMusic();


                alert(
                    "Settings reset successfully 🔄"
                );

            }
        );

    }


    /* =====================================================
       APPLY SETTINGS
    ===================================================== */

    function applySettings() {

        document
            .querySelectorAll(".sisterName")
            .forEach(function (element) {

                element.textContent =
                    settings.sisterName ||
                    "Khushi";

            });


        var heroText =
            document.querySelector(
                ".hero-text"
            );


        if (heroText) {

            heroText.textContent =
                settings.welcome ||
                "Someone secretly created a tiny digital world just for you...";

        }


        if (music) {

            music.volume =
                Number(settings.volume || 0.65);

        }


        loadPhoto();

        updateCertificate();

    }


    applySettings();

    loadAdminValues();

    updateProgress();


    /* =====================================================
       CONFETTI
    ===================================================== */

    function makeConfetti() {

        var symbols = [
            "💖",
            "🎀",
            "✨",
            "🌸",
            "🎉",
            "💫",
            "🦋"
        ];


        for (
            var i = 0;
            i < 35;
            i++
        ) {

            var item =
                document.createElement(
                    "div"
                );


            item.textContent =
                symbols[
                    Math.floor(
                        Math.random() *
                        symbols.length
                    )
                ];


            item.style.position =
                "fixed";

            item.style.left =
                Math.random() * 100 +
                "vw";

            item.style.top =
                "-30px";

            item.style.fontSize =
                (18 +
                    Math.random() * 20) +
                "px";

            item.style.zIndex =
                "10000";

            item.style.pointerEvents =
                "none";

            item.style.transition =
                "transform 3s linear, opacity 3s linear";


            document.body.appendChild(item);


            requestAnimationFrame(
                function () {

                    item.style.transform =
                        "translateY(" +
                        (window.innerHeight + 100) +
                        "px) rotate(" +
                        (Math.random() * 720) +
                        "deg)";

                    item.style.opacity =
                        "0";

                }
            );


            setTimeout(
                function () {
                    item.remove();
                },
                3200
            );

        }

    }


    console.log(
        "Raksha Bandhan website loaded successfully 💖"
    );

});