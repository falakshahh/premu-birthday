
/* =====================================
   1. PERSONAL DETAILS
===================================== */

const NAME = "Prem";

const LETTER = `Happy Birthday, Prem!

I'm so lucky to have you in my life.

Thank you for every laugh, every silly moment
and for always being there.

I hope this year gives you everything
you're wishing for.

May your life always be filled with happiness,
love, laughter and beautiful memories.

With lots of love ♥

your falak
`;


/* =====================================
   2. MEMORY BOOK DETAILS
===================================== */

const MEMORIES = [
    {
        image: "images/photo1.jpeg",
        caption: "Your fav pic"
    },
    {
        image: "images/photo2.jpeg",
        caption: "Fav artist of all time"
    },
    {
        image: "images/photo3.jpeg",
        caption: "Still wants skin like you"
    },
    {
        image: "images/photo4.jpeg",
        caption: "I wish I was that pancake"
    },
    {
        image: "images/photo5.jpeg",
        caption: "I'm saying areeeee to you"
    },
    {
        image: "images/photo6.jpeg",
        caption: "Cutu picture"
    },
    {
        image: "images/photo7.jpeg",
        caption: "Chalo chalo finally your fav black & white"
    },
    {
        image: "images/photo8.jpeg",
        caption: "My jaw is better"
    },
    {
        image: "images/photo9.jpeg",
        caption: "Keep making me laugh whole life"
    }
];


/* =====================================
   3. SELECT HTML ELEMENTS
===================================== */

const $ = (selector) => document.querySelector(selector);


/* =====================================
   4. SET PERSONAL DETAILS
===================================== */

$("#hello").innerHTML = `Happy Birthday<br><span>${NAME}</span>`;

$("#msg").textContent = LETTER;


/* =====================================
   5. PAGE NAVIGATION
===================================== */

function goToPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {

        page.classList.remove("active");

    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {

        selectedPage.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        floatingEffect();

    }
}


/* =====================================
   6. ALL NAVIGATION BUTTONS
===================================== */

document.querySelectorAll("[data-go]").forEach(button => {

    button.addEventListener("click", () => {

        const destination = button.dataset.go;

        goToPage(destination);

    });

});


/* =====================================
   7. FLOATING HEARTS AND SPARKLES
===================================== */

function floatingEffect() {

    const decorations = ["♡", "✧", "♥", "✦"];

    for (let i = 0; i < 12; i++) {

        const item = document.createElement("span");

        item.className = "decoration";

        item.textContent =
            decorations[Math.floor(Math.random() * decorations.length)];

        item.style.left = Math.random() * 95 + "vw";

        item.style.bottom = "-30px";

        item.style.color = "#789bd0";

        item.style.fontSize =
            (18 + Math.random() * 20) + "px";

        item.style.animationDuration =
            (3 + Math.random() * 3) + "s";

        document.body.appendChild(item);

        item.addEventListener("animationend", () => {

            item.remove();

        });

    }

}


/* =====================================
   8. BIRTHDAY CANDLES
===================================== */

let candlesLeft = 5;

const candlesContainer = $(".candles");

for (let i = 0; i < 5; i++) {

    const candle = document.createElement("button");

    candle.className = "candle";

    candle.setAttribute(
        "aria-label",
        "Blow out candle " + (i + 1)
    );

    candle.type = "button";

    candle.addEventListener("click", () => {

        if (candle.classList.contains("out")) {
            return;
        }

        candle.classList.add("out");

        candlesLeft--;

        $("#hint").textContent =
            candlesLeft + " candles remaining!";

        if (candlesLeft === 0) {

            $("#ct").textContent = "Happy Birthday My Premu!";

            $("#hint").textContent =
                "Make a wish! You deserve all the happiness ♡";

            $("#next").hidden = false;

            celebrate();

        }

    });

    candlesContainer.appendChild(candle);

}


/* =====================================
   9. BIRTHDAY CELEBRATION
===================================== */

function celebrate() {

    const decorations = [
        "♡", "♥", "✧", "✦", "❀"
    ];

    for (let i = 0; i < 40; i++) {

        const item = document.createElement("span");

        item.className = "decoration";

        item.textContent =
            decorations[Math.floor(Math.random() * decorations.length)];

        item.style.left = Math.random() * 100 + "vw";

        item.style.bottom = "-30px";

        item.style.color = "#668dc9";

        item.style.fontSize =
            (20 + Math.random() * 25) + "px";

        const duration = 2 + Math.random() * 3;

        item.style.setProperty("--duration", duration + "s");

        document.body.appendChild(item);

        item.addEventListener("animationend", () => {

            item.remove();

        });

    }

}


/* =====================================
   10. MEMORY BOOK
===================================== */

let currentPage = 0;

function showMemory() {

    const memory = MEMORIES[currentPage];

    $("#memory-img").src = memory.image;

    $("#memory-caption").textContent = memory.caption;

    $("#memory-img").alt = memory.caption;

}


$("#turn").addEventListener("click", () => {

    currentPage++;

    if (currentPage >= MEMORIES.length) {

        currentPage = 0;

    }

    showMemory();

});


$("#previous").addEventListener("click", () => {

    currentPage--;

    if (currentPage < 0) {

        currentPage = MEMORIES.length - 1;

    }

    showMemory();

});


/* =====================================
   11. INITIALIZE MEMORY BOOK
===================================== */

showMemory();


/* =====================================
   12. INITIAL DECORATIONS
===================================== */

floatingEffect();
