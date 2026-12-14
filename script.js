function beginJourney() {
    const welcome = document.querySelector(".welcome");

    welcome.style.opacity = "0";
    welcome.style.transform = "translateY(-20px)";
    welcome.style.transition = "1s ease";

    setTimeout(() => {
        welcome.innerHTML = `
            <p class="small-text">BEFORE WE GO ANY FURTHER...</p>

            <h1>Can I tell you<br>something? ✨</h1>

            <p class="description">
                This isn't an ordinary message.
                It's a little collection of thoughts
                that someone has been wanting to share.
            </p>

            <button onclick="showNextPage()">
                I'm listening <span>♡</span>
            </button>

            <p class="mystery">
                No expectations. Just something sincere.
            </p>
        `;

        welcome.style.opacity = "1";
        welcome.style.transform = "translateY(0)";
    }, 1000);
}

function showNextPage() {
    const welcome = document.querySelector(".welcome");

    welcome.style.opacity = "0";
    welcome.style.transition = "1s ease";

    setTimeout(() => {
        welcome.innerHTML = `
            <p class="small-text">SOMETHING WORTH APPRECIATING</p>

            <h1>There's something<br>beautiful about you. 💜</h1>

            <p class="description">
                It's not always about grand gestures
                or extraordinary moments.

                Sometimes, it's simply the way someone
                carries themselves, the energy they bring,
                and the little things that make them
                uniquely who they are.
            </p>

            <p class="description">
                And you deserve to be appreciated
                for all those little things.
            </p>

            <button onclick="showLetter()">
                There's more I'd love to share ♡
            </button>

            <p class="mystery">
                Take your time. There's no rush.
            </p>
        `;

        welcome.style.opacity = "1";
    }, 1000);
}
function showLetter() {
    const welcome = document.querySelector(".welcome");

    welcome.style.opacity = "0";

    setTimeout(() => {
        welcome.innerHTML = `
            <p class="small-text">A FEW WORDS FROM THE HEART</p>

            <h1>A little honesty... 💌</h1>

            <p class="description">
                I may not know every chapter of your story,
                but I'd genuinely love the opportunity
                to know more of it.
            </p>

            <p class="description">
                No pressure, no expectations.
                Just a sincere appreciation for the person
                you are and the possibility of getting
                to know you better.
            </p>

            <button onclick="showGallery()">
    A little more... 💜
</button>
        `;

        welcome.style.opacity = "1";
    }, 1000);
}
function showFinalMessage() {
    const welcome = document.querySelector(".welcome");

    welcome.style.opacity = "0";
    welcome.style.transform = "translateY(-20px)";
    welcome.style.transition = "1s ease";

    setTimeout(() => {
        welcome.innerHTML = `
            <p class="small-text">AND NOW, THE LITTLE SECRET...</p>

            <h1>It was me. ❤️</h1>

            <p class="description">
                Harriet, if you've made it this far,
                there's something I'd really like you to know.
            </p>

            <p class="description">
                I'm Andrew.

                I created this little experience because
                I wanted to do something different,
                something thoughtful, and something
                that could bring a smile to your face.
            </p>

            <h2 style="color: #e4c5ff; margin: 30px 0;">
                I think you're special, Harriet. 💜
            </h2>

            <p class="description">
                I'd love the chance to know you better,
                one conversation at a time.

                No pressure to feel the same way.
                Your happiness matters too.
            </p>

            <p class="mystery">
                With genuine admiration,<br>
                Andrew ❤️
            </p>
        `;

        welcome.style.opacity = "1";
        welcome.style.transform = "translateY(0)";
    }, 1000);
}
// Floating Hearts Effect

function createFloatingHeart() {
    const heart = document.createElement("div");

    heart.className = "floating-heart";

    const hearts = ["💜", "💗", "♡", "✨"];

    heart.innerHTML = hearts[
        Math.floor(Math.random() * hearts.length)
    ];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration =
        (Math.random() * 5 + 6) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 11000);
}

setInterval(createFloatingHeart, 900);


// Shooting Stars Effect

function createShootingStar() {
    const star = document.createElement("div");

    star.className = "shooting-star";

    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 50 + "vh";

    document.body.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, 2000);
}

setInterval(createShootingStar, 4000);
function showGallery() {
    const welcome = document.querySelector(".welcome");

    welcome.style.opacity = "0";

    setTimeout(() => {
        welcome.innerHTML = `
            <p class="small-text">A LITTLE COLLECTION OF YOU</p>

            <h1>Simply Beautiful. 💜</h1>

            <p class="description">
                Sometimes a picture captures
                a beauty that words cannot explain.
            </p>

            <div class="gallery">
                <div class="photo-card">
                    <img src="images/harriet1.jpg">
                </div>

                <div class="photo-card">
                    <img src="images/harriet2.jpg">
                </div>

                <div class="photo-card">
                    <img src="images/harriet3.jpg">
                </div>

                <div class="photo-card">
                    <img src="images/harriet4.jpg">
                </div>

                <div class="photo-card">
                    <img src="images/harriet5.jpg">
                </div>
                        </div>

            <div class="lightbox" onclick="closePhoto()">
                <span class="close-lightbox">&times;</span>
                <img src="" alt="Harriet's photo">
            </div>

            <button onclick="showFinalMessage()">
                One last thing... ❤️
            </button>
        `;

        welcome.style.opacity = "1";

    }, 1000);
}
// Photo enlargement

function openPhoto(src) {
    const viewer = document.querySelector(".lightbox");

    viewer.querySelector("img").src = src;

    viewer.classList.add("active");
}

function closePhoto() {
    document.querySelector(".lightbox").classList.remove("active");
}
function toggleMusic() {
    const music = document.getElementById("backgroundMusic");
    const button = document.getElementById("musicButton");

    if (music.paused) {
        music.play();
        button.innerHTML = "⏸ Pause Music";
    } else {
        music.pause();
        button.innerHTML = "🎵 Play Music";
    }
}