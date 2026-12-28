"use strict";

const adviceId = document.querySelector(".card__number");
const adviceMessage = document.querySelector(".card__text");
const adviceBtn = document.querySelector(".card__dice");

async function getAdviceData() {
    const url = "https://api.adviceslip.com/advice";
    try {
        const res = await fetch(url);
        if (!res.ok) {
            throw new Error(`Request failed: ${res.status}`);
        }
        const data = await res.json();
        return data.slip;
    } catch (error) {
        console.error("Fetch failed:", error);
    }
}

async function showAdvice() {
    const slip = await getAdviceData();
    if (!slip) {
        adviceId.textContent = "";
        adviceMessage.textContent = "Something went wrong. Please try again.";
        return;
    }
    adviceId.textContent = slip.id;
    adviceMessage.textContent = slip.advice;
}

adviceBtn.addEventListener("click", showAdvice);

showAdvice();