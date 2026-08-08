let count = 0;

const fact = document.getElementById("fact");
const counter = document.getElementById("counter");
const themeBtn = document.getElementById("themeBtn");

async function getFact() {
    fact.innerText = "🐾 Getting a new fact...";

    try {
        const response = await fetch("https://catfact.ninja/fact");
        const data = await response.json();

        fact.innerText = data.fact;

        count++;
        counter.innerText = count;
    } catch (error) {
        fact.innerText = "😿 Sorry! Something went wrong.";
    }
}

function copyFact() {
    navigator.clipboard.writeText(fact.innerText);
    alert("Fact copied!");
}

function speakFact() {
    const speech = new SpeechSynthesisUtterance(fact.innerText);
    speechSynthesis.speak(speech);
}

function saveFact() {
    localStorage.setItem("savedFact", fact.innerText);
    alert("❤️ Fact saved!");
}

function toggleTheme() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.innerText = "☀️";
    } else {
        themeBtn.innerText = "🌙";
    }
}