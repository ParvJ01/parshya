
// ================================
// RELATIONSHIP DATA
// ================================

const stories = [

    {
        title: "It All Started With A Snap",
        date: "25 August 2024",
        icon: "👻",
        heading: "When our paths crossed",
        photo: "Our first memories",

        paragraphs: [
            "On 25 August 2024, two people who knew nothing about each other became friends on Snapchat.",
            "In the beginning, we were simply exchanging random snaps.",
            "Then one day, I replied to one of her snaps. A simple reply slowly turned into conversations, and those conversations turned into a friendship."
        ],

        quote: "Neither of us knew what this little beginning would become."
    },

    {
        title: "From Friendship To Love",
        date: "May 2025",
        icon: "💕",
        heading: "When my feelings changed",
        photo: "Our special moment",

        paragraphs: [
            "As time passed, our friendship became something I truly valued.",
            "In May 2025, I realised that my feelings for her had grown beyond friendship.",
            "I finally told her how I felt. After a few days, she confessed her feelings too."
        ],

        quote: "What started with a simple snap streak had slowly turned into love."
    },

    {
        title: "The Night Everything Changed",
        date: "16 May 2025",
        icon: "🌙",
        heading: "Three little words",
        photo: "A night to remember",

        paragraphs: [
            "Some nights are impossible to forget.",
            "That night, something beautiful happened. Three little words carried feelings that had been growing for days.",
            "A moment that became a memory I will always hold close to my heart."
        ],

        quote: "I Love You ❤️"
    },

    {
        title: "The Day We Finally Met",
        date: "7 October 2026",
        icon: "🫂",
        heading: "From screen to reality",
        photo: "Our first meeting",

        paragraphs: [
            "For so long, we knew each other through our phones.",
            "Through Snapchat, messages and late-night calls, we became part of each other's everyday lives.",
            "And finally, on 7 October 2026, we met in real life for the very first time."
        ],

        quote: "No screen between us. Just us, in the same place."
    },

    {
        title: "While The World Was Asleep",
        date: "Our late-night calls",
        icon: "🌃",
        heading: "Conversations that became memories",
        photo: "Our late nights",

        paragraphs: [
            "There is something special about talking to you when the rest of the world is asleep.",
            "The random conversations, the laughter and the moments that make us forget the time.",
            "Those calls became more than just conversations. They became memories."
        ],

        quote: "Distance never stopped us from being part of each other's lives."
    }

];


// ================================
// MEMORY GALLERY DATA
// ================================


const memories = [

    {
        icon: "📸",
        title: "Where It All Began",
        caption: "Where our little universe began.",
        image: "images/1.png"
    },
    
    {
        icon: "✨",
        title: "You & Me, Always",
        caption: "Our story is still being written.",
        image: "images/psart.png"
    },
    {
        icon: "❤️",
        title: "Our Special Moments",
        caption: "The little moments that mean everything.",
        image: "images/sm.jpeg"
    },
    {
        icon: "💌",
        title: "Little Things That Matter",
        caption: "Memories I never want to forget.",
        image: "images/psm.jpg"
    },

    {
        icon: "🌙",
        title: "Late-Night Conversations",
        caption: "While the rest of the world was asleep.",
        image: "images/lnc.jpg"
    },

    {
        icon: "🫂",
        title: "Our First Meeting",
        caption: "Finally, no screen between us.",
        image: "images/l8.jpg"
    },



];



// ================================
// CHAPTER MENU
// ================================

const chapterGrid = document.getElementById("chapterGrid");

stories.forEach(function(story, index) {

    chapterGrid.innerHTML += `
        <button class="chapter-card"
                data-story="${index}">

            <span class="number">
                CHAPTER 0${index + 1}
            </span>

            <div class="chapter-icon">
                ${story.icon}
            </div>

            <h3>${story.title}</h3>

            <p>${story.date}</p>

        </button>
    `;

});

chapterGrid.innerHTML += `
    <button class="chapter-card" data-open="gallery">
        <span class="number">MEMORY VAULT</span>
        <div class="chapter-icon">📸</div>
        <h3>Little Pieces Of Us</h3>
        <p>Explore our photographs</p>
    </button>

    <button class="chapter-card" data-open="letter">
        <span class="number">FROM MY HEART</span>
        <div class="chapter-icon">💌</div>
        <h3>To My Shreya</h3>
        <p>A personal letter</p>
    </button>

    <button class="chapter-card" data-open="final">
        <span class="number">TO BE CONTINUED</span>
        <div class="chapter-icon">✨</div>
        <h3>One Last Thing</h3>
        <p>A little surprise</p>
    </button>
`;


// ================================
// OPEN INDIVIDUAL SCREENS
// ================================

function navigate(page) {
    window.location.hash = page;
}

function showScreen() {

    let page = window.location.hash.slice(1) || "home";

    let target = document.getElementById(page);

    if (!target || !target.classList.contains("screen")) {
        page = "home";
        target = document.getElementById("home");
    }

    document.querySelectorAll(".screen").forEach(function(screen) {
        screen.classList.remove("active");
    });

    target.classList.add("active");

    window.scrollTo(0, 0);

    document.title = page === "home"
        ? "Our Little Universe ♡"
        : target.querySelector("h2").textContent + " | P & S";
}

window.addEventListener("hashchange", showScreen);

showScreen();


// ================================
// OPEN A STORY CHAPTER
// ================================

let currentStory = 0;

function openStory(index) {

    currentStory = index;

    const story = stories[index];

    document.getElementById("storyChapter").textContent =
        "CHAPTER 0" + (index + 1);

    document.getElementById("storyTitle").textContent =
        story.title;

    document.getElementById("storyDate").textContent =
        story.date;

    document.getElementById("storyHeading").textContent =
        story.heading;

    document.getElementById("storyPhoto").innerHTML = `
        <span>${story.icon}</span>
        <p>${story.photo}</p>
    `;

    document.getElementById("storyParagraphs").innerHTML =
        story.paragraphs.map(function(paragraph) {
            return `<p>${paragraph}</p>`;
        }).join("");

    document.getElementById("storyQuote").textContent =
        story.quote;

    document.getElementById("previousBtn").hidden =
        index === 0;

    document.getElementById("nextBtn").textContent =
        index === stories.length - 1
        ? "Explore Memories →"
        : "Next Memory →";

    if (window.location.hash === "#story") {
        window.scrollTo(0, 0);
    } else {
        navigate("story");
    }
}

document.addEventListener("click", function(event) {

    const pageButton = event.target.closest("[data-open]");

    if (pageButton) {
        navigate(pageButton.dataset.open);
    }

    const storyButton = event.target.closest("[data-story]");

    if (storyButton) {
        openStory(Number(storyButton.dataset.story));
    }

});

document.getElementById("previousBtn")
    .addEventListener("click", function() {
        openStory(currentStory - 1);
    });

document.getElementById("nextBtn")
    .addEventListener("click", function() {

        if (currentStory < stories.length - 1) {
            openStory(currentStory + 1);
        } else {
            navigate("gallery");
        }

    });


// ================================
// MEMORY GALLERY
// ================================


/* ================================
   PREMIUM MEMORY GALLERY
   ================================ */

const galleryGrid = document.getElementById("galleryGrid");

const dialog = document.getElementById("memoryDialog");

const dialogContent = document.getElementById("dialogContent");

let currentMemory = 0;

function memoryPhoto(memory) {

    if (memory.image) {
        return `
            <img
                src="${memory.image}"
                alt="${memory.title}"
                class="real-memory-photo"
            >
        `;
    }

    return `
        <div class="memory-placeholder">
            <span>${memory.icon}</span>
            <small>Our little memory</small>
        </div>
    `;
}


/* Create gallery cards */

memories.forEach(function(memory, index) {

    const card = document.createElement("button");

    card.className = "memory-card";

    card.innerHTML = `
        <div class="memory-photo">
            ${memoryPhoto(memory)}
        </div>

        <p>${memory.title}</p>

        <span class="memory-explore">
            Explore memory ♡
        </span>
    `;

    card.addEventListener("click", function() {
        openMemory(index);
    });

    galleryGrid.appendChild(card);

});


/* Open individual memory */

function openMemory(index) {

    currentMemory =
        (index + memories.length) % memories.length;

    const memory = memories[currentMemory];

    dialog.classList.add("gallery-dialog");

    dialogContent.innerHTML = `

        <div class="memory-viewer">

            <p class="memory-count">
                ${String(currentMemory + 1).padStart(2, "0")}
                /
                ${String(memories.length).padStart(2, "0")}
            </p>

            <div class="memory-viewer-photo">
                ${memoryPhoto(memory)}
            </div>

            <h2>${memory.title}</h2>

            <p class="memory-caption">
                ${memory.caption}
            </p>

            <div class="memory-controls">

                <button id="previousMemory"
                        aria-label="Previous memory">
                    ←
                </button>

                <span>♡</span>

                <button id="nextMemory"
                        aria-label="Next memory">
                    →
                </button>

            </div>

        </div>
    `;

    if (!dialog.open) {
        dialog.showModal();
    }

    document.getElementById("previousMemory")
        .addEventListener("click", function() {
            openMemory(currentMemory - 1);
        });

    document.getElementById("nextMemory")
        .addEventListener("click", function() {
            openMemory(currentMemory + 1);
        });
}


/* Close gallery */

document.querySelector(".close-dialog")
    .addEventListener("click", function() {
        dialog.close();
    });

dialog.addEventListener("click", function(event) {

    if (event.target === dialog) {
        dialog.close();
    }

});


/* Keyboard navigation */

document.addEventListener("keydown", function(event) {

    if (
        !dialog.open ||
        !dialog.classList.contains("gallery-dialog")
    ) {
        return;
    }

    if (event.key === "ArrowLeft") {
        event.preventDefault();
        openMemory(currentMemory - 1);
    }

    if (event.key === "ArrowRight") {
        event.preventDefault();
        openMemory(currentMemory + 1);
    }

});

dialog.addEventListener("close", function() {
    dialog.classList.remove("gallery-dialog");
});





// ================================
// LOVE LETTER
// ================================


/* ================================
   CINEMATIC LOVE LETTER
   ================================ */

const letterOverlay = document.createElement("div");

letterOverlay.className = "letter-overlay";

letterOverlay.innerHTML = `
    <div class="letter-experience">

        <button class="letter-close"
                aria-label="Close letter">
            ✕
        </button>

        <p class="letter-intro">
            A few words from my heart...
        </p>

        <div class="envelope-wrapper">

            <div class="animated-envelope">

                <div class="envelope-flap"></div>

                <div class="envelope-seal">♥</div>

                <article class="letter-paper">

                    <span class="letter-decoration">♡</span>

                    <h2>Dear Shreya,</h2>

                    <p>
                        I never imagined that someone I
                        randomly connected with on Snapchat
                        would become such an important
                        part of my life.
                    </p>

                    <p>
                        From our first snaps to our friendship,
                        from our late-night conversations to
                        finally meeting you, every little
                        moment has its own place in my heart.
                    </p>

                    <p>
                        Thank you for being a part of my life
                        and for giving me memories that I
                        will always grateful.
                    </p>

                    <p class="letter-signature">
                        Forever yours,<br>
                        Parv ❤️
                    </p>

                </article>

                <div class="envelope-pocket"></div>

            </div>

        </div>

        <p class="letter-footer">
            Written with love, only for you.
        </p>

    </div>
`;

document.body.appendChild(letterOverlay);

const letterClose = letterOverlay.querySelector(".letter-close");

function openLoveLetter() {

    letterOverlay.classList.remove("closing");

    letterOverlay.classList.add("visible");

    document.body.style.overflow = "hidden";

    letterClose.focus();
}

function closeLoveLetter() {

    letterOverlay.classList.add("closing");

    setTimeout(function() {

        letterOverlay.classList.remove(
            "visible",
            "closing"
        );

        document.body.style.overflow = "";

        document.getElementById("openLetter").focus();

    }, 400);
}

document.getElementById("openLetter")
    .addEventListener("click", openLoveLetter);

letterClose.addEventListener("click", closeLoveLetter);

letterOverlay.addEventListener("click", function(event) {

    if (event.target === letterOverlay) {
        closeLoveLetter();
    }

});

document.addEventListener("keydown", function(event) {

    if (
        event.key === "Escape" &&
        letterOverlay.classList.contains("visible")
    ) {
        closeLoveLetter();
    }

});



// ================================
// FINAL SURPRISE
// ================================

// ================================
// CINEMATIC FINAL SURPRISE
// ================================

const surpriseBtn =
    document.getElementById("surpriseBtn");

const surpriseMessage =
    document.getElementById("surpriseMessage");

const giftWrapper =
    document.getElementById("giftWrapper");

const replayStory =
    document.getElementById("replayStory");


/* Create a burst of romantic hearts */

function surpriseHearts() {

    const colors = [
        "#ff477e",
        "#ff8fab",
        "#ffb3c6",
        "#c9184a"
    ];

    for (let i = 0; i < 30; i++) {

        const heart =
            document.createElement("span");

        heart.className = "surprise-heart";

        heart.textContent =
            Math.random() > 0.5 ? "♥" : "♡";

        heart.style.setProperty(
            "--x",
            (Math.random() * 300 - 150) + "px"
        );

        heart.style.setProperty(
            "--y",
            -(Math.random() * 300 + 50) + "px"
        );

        heart.style.color =
            colors[Math.floor(
                Math.random() * colors.length
            )];

        heart.style.fontSize =
            (Math.random() * 20 + 15) + "px";

        giftWrapper.appendChild(heart);

        setTimeout(function() {
            heart.remove();
        }, 1500);
    }
}


/* Reveal the surprise */

surpriseBtn.addEventListener("click", function() {

    if (surpriseBtn.disabled) return;

    surpriseBtn.disabled = true;

    surpriseHearts();

    surpriseBtn.classList.add("gift-open");

    setTimeout(function() {

        giftWrapper.hidden = true;

        surpriseMessage.hidden = false;

        surpriseMessage.classList.add(
            "surprise-visible"
        );

        surpriseMessage.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 700);

});


/* Reset when entering the final page again */

function resetSurprise() {

    giftWrapper.hidden = false;

    surpriseMessage.hidden = true;

    surpriseMessage.classList.remove(
        "surprise-visible"
    );

    surpriseBtn.classList.remove("gift-open");

    surpriseBtn.disabled = false;
}


window.addEventListener("hashchange", function() {

    if (window.location.hash === "#final") {
        resetSurprise();
    }

});


/* Replay the entire story */

replayStory.addEventListener("click", function() {

    resetSurprise();

    navigate("home");

});


// ================================
// RELATIONSHIP COUNTER
// ================================

const startDate = new Date("2024-08-25T00:00:00");

function updateCounter() {

    const difference = Math.max(
        0,
        new Date() - startDate
    );

    const seconds = Math.floor(difference / 1000);

    document.getElementById("days").textContent =
        Math.floor(seconds / 86400);

    document.getElementById("hours").textContent =
        Math.floor(seconds / 3600) % 24;

    document.getElementById("minutes").textContent =
        Math.floor(seconds / 60) % 60;

    document.getElementById("seconds").textContent =
        seconds % 60;

}

updateCounter();

setInterval(updateCounter, 1000);


// ================================
// ANIMATED STARS
// ================================

const stars = document.getElementById("stars");

for (let i = 0; i < 120; i++) {

    const star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";

    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 3 + "s";

    stars.appendChild(star);

}


// ================================
// BACKGROUND MUSIC
// ================================

const music = document.getElementById("bgMusic");

const musicBtn = document.getElementById("musicBtn");

music.volume = 0.3;

musicBtn.addEventListener("click", async function() {

    if (music.paused) {

        try {

            await music.play();

            musicBtn.classList.add("playing");

            musicBtn.textContent = "❚❚";

        } catch (error) {

            alert("Add a music.mp3 file to your project folder first.");

        }

    } else {

        music.pause();

        musicBtn.classList.remove("playing");

        musicBtn.textContent = "♫";

    }

});



/* Floating romantic hearts */

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("floating-heart");

    const hearts = ["♥", "♡", "❤"];

    const colors = [
        "#FF477E",
        "#FF8FAB",
        "#C9184A",
        "#FFB3C6"
    ];

    heart.textContent =
        hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 15 + 10 + "px";

    heart.style.color =
        colors[Math.floor(Math.random() * colors.length)];

    heart.style.animationDuration =
        Math.random() * 5 + 6 + "s";

    document.body.appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 11000);
}

setInterval(createHeart, 900);


/* =================================
   OUR SPECIAL MOMENTS ALBUM
   ================================= */

const specialMoments = [

    {
        type: "photo",
        src: "images/s1.jpeg",
    },
    {
        type: "photo",
        src: "images/s2.jpg",
    },
    {
        type: "photo",
        src: "images/s3.jpg",
    },
    {
        type: "photo",
        src: "images/s4.jpg",
    },
    {
        type: "photo",
        src: "images/s5.jpg",
    },
    {
        type: "photo",
        src: "images/s6.jpg",
    },
    {
        type: "photo",
        src: "images/s7.jpg",
    },
    {
        type: "photo",
        src: "images/s8.jpg",
    },
    {
        type: "photo",
        src: "images/s9.jpg",
    },
    {
        type: "photo",
        src: "images/s10.jpg",
    },
    {
        type: "photo",
        src: "images/s11.jpg",
    },

    {
        type: "video",
        src: "images/v1.mp4",
    },

    {
        type: "photo",
        src: "images/s12.jpg",
    },

    {
        type: "video",
        src: "images/v2.mp4",
    },
    {
        type: "video",
        src: "images/1v.mp4",
    },
    {
        type: "photo",
        src: "images/fm.jpg",
    },
    {
        type: "photo",
        src: "images/n.jpg",
    },
    {
        type: "photo",
        src: "images/l2.jpg",
    },
    {
        type: "photo",
        src: "images/l1.webp",
    },
    {
        type: "photo",
        src: "images/psart.png",
    },
    {
        type: "photo",
        src: "images/c1.jpg",
    },
    {
        type: "photo",
        src: "images/l3.jpg",
    },
    {
        type: "photo",
        src: "images/c2.jpg",
    },
    {
        type: "photo",
        src: "images/h1.jpg",
    },
    {
        type: "photo",
        src: "images/h2.jpg",
    },
    {
        type: "photo",
        src: "images/c3.jpg",
    },
    {
        type: "photo",
        src: "images/l4.jpg",
    },
    {
        type: "photo",
        src: "images/l5.jpg",
    },
    {
        type: "photo",
        src: "images/l6.jpg",
    },
    {
        type: "photo",
        src: "images/ps.png",
    },
    {
        type: "photo",
        src: "images/l7.jpg",
    },
    {
        type: "photo",
        src: "images/c4.jpg",
    },
    {
        type: "photo",
        src: "images/c5.jpg",
    },
    {
        type: "photo",
        src: "images/sm.jpeg",
    },
    {
        type: "photo",
        src: "images/l9.jpg",
    },
    {
        type: "photo",
        src: "images/l10.jpg",
    },

];

const albumGrid = document.getElementById("albumGrid");
const albumDialog = document.getElementById("albumDialog");
const albumMedia = document.getElementById("albumMedia");

let filteredMoments = [...specialMoments];
let currentAlbumIndex = 0;


/* Display photographs and videos */

function albumThumbnail(moment) {

    if (!moment.src) {
        return `
            <div class="album-placeholder">
                <span>${moment.type === "video" ? "🎬" : "📷"}</span>
                <small>${moment.type === "video" ? "Video" : "Photograph"} coming soon</small>
            </div>
        `;
    }

    if (moment.type === "video") {
        return `
            <video preload="metadata"
                   src="${moment.src}"></video>
        `;
    }

    return `
        <img src="${moment.src}"
             alt="${moment.title}"
             loading="lazy">
    `;
}


/* Create album cards */

function renderAlbum(filter = "all") {

    filteredMoments = filter === "all"
        ? [...specialMoments]
        : specialMoments.filter(
            moment => moment.type === filter
        );

    albumGrid.innerHTML = "";

    if (filteredMoments.length === 0) {
        albumGrid.innerHTML =
            `<p>No memories added here yet. ♡</p>`;
        return;
    }

    filteredMoments.forEach(function(moment, index) {

        const card = document.createElement("button");

        card.className = "album-card";

        card.innerHTML = `
            <div class="album-thumbnail">

                ${albumThumbnail(moment)}

                ${moment.type === "video"
                    ? `<span class="album-play">▶</span>`
                    : ""}
            </div>

        `;

        card.addEventListener("click", function() {
            openAlbumMemory(index);
        });

        albumGrid.appendChild(card);

    });

}

renderAlbum();


/* Open full-size photograph or video */

function openAlbumMemory(index) {

    if (filteredMoments.length === 0) return;

    currentAlbumIndex =
        (index + filteredMoments.length) %
        filteredMoments.length;

    const moment = filteredMoments[currentAlbumIndex];

    document.getElementById("albumCount").textContent =
        `${currentAlbumIndex + 1} / ${filteredMoments.length}`;


    if (!moment.src) {

        albumMedia.innerHTML = `
            <div class="album-placeholder">
                <span>${moment.type === "video" ? "🎬" : "📷"}</span>
                <p>Your ${moment.type} will appear here.</p>
            </div>
        `;

    } else if (moment.type === "video") {

        albumMedia.innerHTML = `
            <video controls playsinline>
                <source src="${moment.src}" type="video/mp4">
                Your browser cannot play this video.
            </video>
        `;

    } else {

        albumMedia.innerHTML = `
            <img src="${moment.src}"
                 alt="${moment.title}">
        `;
    }

    if (!albumDialog.open) {
        albumDialog.showModal();
    }
}


/* Photo and video filters */

document.querySelectorAll(".album-filter")
    .forEach(function(button) {

        button.addEventListener("click", function() {

            document.querySelectorAll(".album-filter")
                .forEach(btn =>
                    btn.classList.remove("active")
                );

            button.classList.add("active");

            renderAlbum(button.dataset.filter);
        });

    });


/* Previous and next memories */

document.getElementById("albumPrevious")
    .addEventListener("click", function() {
        openAlbumMemory(currentAlbumIndex - 1);
    });

document.getElementById("albumNext")
    .addEventListener("click", function() {
        openAlbumMemory(currentAlbumIndex + 1);
    });


/* Close viewer */

document.getElementById("closeAlbum")
    .addEventListener("click", function() {
        albumDialog.close();
    });

albumDialog.addEventListener("click", function(event) {

    if (event.target === albumDialog) {
        albumDialog.close();
    }

});


/* Stop video playback when closing */

albumDialog.addEventListener("close", function() {

    const video = albumMedia.querySelector("video");

    if (video) video.pause();

    albumMedia.innerHTML = "";

});


/* Keyboard navigation */

document.addEventListener("keydown", function(event) {

    if (!albumDialog.open) return;

    if (event.key === "ArrowLeft") {
        openAlbumMemory(currentAlbumIndex - 1);
    }

    if (event.key === "ArrowRight") {
        openAlbumMemory(currentAlbumIndex + 1);
    }

});
