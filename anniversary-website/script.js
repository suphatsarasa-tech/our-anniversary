/* ==========================================
   SETTINGS
========================================== */

const PASSWORD = "2606";

/*
    วันเริ่มคบกัน
    26 มิถุนายน 2024
*/
const START_DATE =
    new Date("2024-06-26T00:00:00");


/* ==========================================
   ELEMENTS
========================================== */

const loginPage =
    document.getElementById("loginPage");

const mainContent =
    document.getElementById("mainContent");

const pinDisplay =
    document.querySelectorAll(".pinDot");

const wrongPassword =
    document.getElementById("wrongPassword");

const numButtons =
    document.querySelectorAll(".numButton[data-number]");

const deleteButton =
    document.getElementById("deleteNumber");

const music =
    document.getElementById("bgMusic");

const musicButton =
    document.getElementById("musicButton");


/* ==========================================
   PIN SYSTEM
========================================== */

let enteredPin = "";


/*
    กดตัวเลข
*/

numButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            if (enteredPin.length >= 4) {
                return;
            }

            enteredPin +=
                button.dataset.number;

            updatePinDisplay();


            /*
                ถ้าครบ 4 ตัว
                ตรวจรหัสทันที
            */

            if (enteredPin.length === 4) {

                setTimeout(
                    checkPassword,
                    200
                );

            }

        }
    );

});


/*
    ปุ่มลบ
*/

deleteButton.addEventListener(
    "click",
    () => {

        enteredPin =
            enteredPin.slice(0, -1);

        wrongPassword.textContent = "";

        updatePinDisplay();

    }
);


/*
    แสดงจุดรหัส
*/

function updatePinDisplay() {

    pinDisplay.forEach(
        (dot, index) => {

            if (
                index <
                enteredPin.length
            ) {

                dot.classList.add("active");

            } else {

                dot.classList.remove("active");

            }

        }
    );

}


/* ==========================================
   CHECK PASSWORD
========================================== */

function checkPassword() {

    if (enteredPin === PASSWORD) {

        /*
            ซ่อนหน้า Login
        */

        loginPage.style.display =
            "none";

        /*
            เปิดเว็บ
        */

        mainContent.classList.remove(
            "hidden"
        );

        /*
            เริ่มระบบ
        */

        startCounter();

        startHearts();

        /*
            พยายามเปิดเพลง
        */

        music.play()
            .then(() => {

                musicButton.textContent =
                    "🎵";

            })
            .catch(() => {

                musicButton.textContent =
                    "🔇";

            });

        /*
            เริ่มวิดีโอ Observer
        */

        setupVideoAutoplay();

        /*
            กลับไปบนสุด
        */

        window.scrollTo(
            0,
            0
        );

    }

    else {

        wrongPassword.textContent =
            "รหัสไม่ถูกต้องนะ 💔";

        /*
            สั่นแป้น
        */

        document.querySelector(
            ".loginCard"
        ).animate(
            [
                {
                    transform:
                        "translateX(0)"
                },
                {
                    transform:
                        "translateX(-10px)"
                },
                {
                    transform:
                        "translateX(10px)"
                },
                {
                    transform:
                        "translateX(-10px)"
                },
                {
                    transform:
                        "translateX(0)"
                }
            ],
            {
                duration: 400
            }
        );

        /*
            รีเซ็ตรหัส
        */

        enteredPin = "";

        updatePinDisplay();

    }

}


/* ==========================================
   MUSIC
========================================== */

musicButton.addEventListener(
    "click",
    () => {

        if (music.paused) {

            music.play();

            musicButton.textContent =
                "🎵";

        }

        else {

            music.pause();

            musicButton.textContent =
                "🔇";

        }

    }
);


/* ==========================================
   COUNTER
========================================== */

function startCounter() {

    updateCounter();

    setInterval(
        updateCounter,
        1000
    );

}


function updateCounter() {

    const now =
        new Date();

    const difference =
        now - START_DATE;


    if (difference < 0) {
        return;
    }


    const totalSeconds =
        Math.floor(
            difference / 1000
        );


    const days =
        Math.floor(
            totalSeconds / 86400
        );


    const hours =
        Math.floor(
            (totalSeconds % 86400)
            / 3600
        );


    const minutes =
        Math.floor(
            (totalSeconds % 3600)
            / 60
        );


    const seconds =
        totalSeconds % 60;


    document.getElementById(
        "days"
    ).textContent = days;


    document.getElementById(
        "hours"
    ).textContent =
        String(hours)
            .padStart(2, "0");


    document.getElementById(
        "minutes"
    ).textContent =
        String(minutes)
            .padStart(2, "0");


    document.getElementById(
        "seconds"
    ).textContent =
        String(seconds)
            .padStart(2, "0");

}


/* ==========================================
   SCROLL
========================================== */

function scrollToSection(id) {

    const element =
        document.getElementById(id);

    if (!element) {
        return;
    }

    element.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* ==========================================
   FLOATING HEARTS
========================================== */

function createHeart() {

    const container =
        document.getElementById(
            "heartContainer"
        );


    const heart =
        document.createElement(
            "div"
        );


    heart.className =
        "heart";


    const hearts = [
        "♥",
        "♡",
        "💗",
        "💕",
        "💖",
        "❤"
    ];


    heart.textContent =
        hearts[
            Math.floor(
                Math.random()
                * hearts.length
            )
        ];


    heart.style.left =
        Math.random() * 100 + "%";


    heart.style.fontSize =
        (
            12 +
            Math.random() * 28
        ) + "px";


    const colors = [
        "#ff6f9f",
        "#ff8fb3",
        "#e95788",
        "#ffb0c9",
        "#d94c7c"
    ];


    heart.style.color =
        colors[
            Math.floor(
                Math.random()
                * colors.length
            )
        ];


    const duration =
        5 +
        Math.random() * 6;


    heart.style.animationDuration =
        duration + "s";


    container.appendChild(
        heart
    );


    setTimeout(
        () => {

            heart.remove();

        },
        duration * 1000
    );

}


function startHearts() {

    /*
        สร้างหัวใจทุก 350ms
    */

    setInterval(
        createHeart,
        350
    );

}


/* ==========================================
   ENVELOPE
========================================== */

const envelope =
    document.getElementById(
        "envelope"
    );


const letterModal =
    document.getElementById(
        "letterModal"
    );


const closeLetter =
    document.getElementById(
        "closeLetter"
    );


const memoryButton =
    document.getElementById(
        "memoryButton"
    );


/*
    กดซอง
*/

envelope.addEventListener(
    "click",
    () => {

        envelope.classList.add(
            "open"
        );


        document.querySelector(
            ".envelopeHint"
        ).textContent =
            "💗 จดหมายกำลังเปิด...";


        setTimeout(
            () => {

                letterModal.classList.add(
                    "show"
                );

            },
            700
        );

    }
);


/*
    ปิดจดหมาย
*/

closeLetter.addEventListener(
    "click",
    () => {

        letterModal.classList.remove(
            "show"
        );

    }
);


/*
    กดอ่านจบ
*/

memoryButton.addEventListener(
    "click",
    () => {

        letterModal.classList.remove(
            "show"
        );


        setTimeout(
            () => {

                scrollToSection(
                    "memoryIntro"
                );

            },
            300
        );

    }
);


/* ==========================================
   CLOSE MODAL OUTSIDE
========================================== */

letterModal.addEventListener(
    "click",
    event => {

        if (
            event.target ===
            letterModal
        ) {

            letterModal.classList.remove(
                "show"
            );

        }

    }
);


/* ==========================================
   VIDEO AUTOPLAY
========================================== */

function setupVideoAutoplay() {

    const videos =
        document.querySelectorAll(
            ".memoryVideo"
        );


    /*
        IntersectionObserver
        ตรวจว่าวิดีโออยู่บนหน้าจอหรือไม่
    */

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        const video =
                            entry.target;


                        /*
                            ถ้าวิดีโออยู่ในหน้าจอ
                            มากกว่า 60%
                        */

                        if (
                            entry.isIntersecting
                        ) {

                            /*
                                เล่นอัตโนมัติ
                            */

                            video.muted = true;


                            video.play()
                                .catch(
                                    error => {

                                        console.log(
                                            "Autoplay ถูก Browser บล็อก",
                                            error
                                        );

                                    }
                                );

                        }

                        else {

                            /*
                                ถ้าเลื่อนออก
                                ให้หยุด
                            */

                            video.pause();

                        }

                    }
                );

            },
            {

                /*
                    60% ของวิดีโอต้องอยู่ในจอ
                */

                threshold: 0.6

            }
        );


    /*
        เริ่ม Observe ทุกวิดีโอ
    */

    videos.forEach(
        video => {

            observer.observe(
                video
            );

        }
    );

}


/* ==========================================
   PHOTO POPUP
========================================== */

const photoModal =
    document.getElementById(
        "photoModal"
    );


const popupImage =
    document.getElementById(
        "popupImage"
    );


const popupText =
    document.getElementById(
        "popupText"
    );


const closePhoto =
    document.getElementById(
        "closePhoto"
    );


const polaroids =
    document.querySelectorAll(
        ".polaroid"
    );


/*
    กดรูป
*/

polaroids.forEach(
    polaroid => {

        polaroid.addEventListener(
            "click",
            () => {

                const image =
                    polaroid.dataset.image;


                const caption =
                    polaroid.dataset.caption;


                popupImage.src =
                    image;


                popupText.textContent =
                    caption;


                photoModal.classList.add(
                    "show"
                );

            }
        );

    }
);


/*
    ปิดรูป
*/

closePhoto.addEventListener(
    "click",
    () => {

        photoModal.classList.remove(
            "show"
        );

    }
);


/*
    คลิกพื้นหลังเพื่อปิด
*/

photoModal.addEventListener(
    "click",
    event => {

        if (
            event.target ===
            photoModal
        ) {

            photoModal.classList.remove(
                "show"
            );

        }

    }
);


/* ==========================================
   ESC KEY
========================================== */

document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {

            letterModal.classList.remove(
                "show"
            );

            photoModal.classList.remove(
                "show"
            );

        }

    }
);