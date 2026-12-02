const form = document.querySelector("form");
const spamBox = document.querySelector(".spam-text");

let spamTextI = "";
let spamTextII = "";
let spamCount = 0;
let SpamText = ["", ""];
let Spam = "";

form.addEventListener("submit", (event) => {
    event.preventDefault();

    spamTextI = document.getElementById("spam text i").value;
    spamTextII = document.getElementById("spam text ii").value;
    spamCount = Number(document.getElementById("spam count").value);

    SpamText[0] = spamTextI;
    SpamText[1] = spamTextII;

    if (spamTextII === "") {
        SpamText[1] = spamTextI;
        Spam = SpamText[Math.floor(Math.random() * SpamText.length)];
        Spam = Spam.repeat(spamCount);
        spamBox.textContent = Spam;
    } else if (spamTextII !== "") {
        Spam = (SpamText[0] + " " + SpamText[1] + " ").repeat(spamCount);
        spamBox.textContent = Spam;
    };
});