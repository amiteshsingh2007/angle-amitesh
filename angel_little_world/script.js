
// ==========================================
// ANGEL'S LITTLE WORLD - MALKIN AI
// Created by Amitesh ❤️
// Gemini + Python Flask Backend
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const chatMessages = document.getElementById("chatMessages");
    const userMessage = document.getElementById("userMessage");
    const sendMessage = document.getElementById("sendMessage");

    // Check chatbot elements
    if (!chatMessages || !userMessage || !sendMessage) {
        console.error("MALKIN AI: Chatbot HTML elements nahi mile!");
        return;
    }

    // Add message to chat
    function addMessage(message, type) {
        const bubble = document.createElement("div");
        bubble.className = "chat-message " + type;
        bubble.textContent = message;

        chatMessages.appendChild(bubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        return bubble;
    }

    // Send message to Python backend
    async function sendToMalkin(message) {

        message = message.trim();

        if (!message) return;

        // Show user message
        addMessage(message, "user-message");

        // Clear input
        userMessage.value = "";

        // Loading message
        const loadingBubble = addMessage(
            "MALKIN AI soch rahi hai... 💗",
            "bot-message"
        );

        sendMessage.disabled = true;

        try {

            const response = await fetch(
                "http://127.0.0.1:5000/chat",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        message: message
                    })
                }
            );

            const data = await response.json();

            if (response.ok && data.success) {

                loadingBubble.textContent =
                    data.reply || "MALKIN AI ka jawab nahi mila.";

            } else {

                loadingBubble.textContent =
                    data.reply || "MALKIN AI se connection mein problem hai.";

                console.error("Backend Error:", data);
            }

        } catch (error) {

            loadingBubble.textContent =
                "Python server se connection nahi ho pa raha. ❤️";

            console.error("MALKIN AI Error:", error);

        } finally {

            sendMessage.disabled = false;

            chatMessages.scrollTop = chatMessages.scrollHeight;

            userMessage.focus();
        }
    }

    // Send button
    sendMessage.addEventListener("click", () => {
        sendToMalkin(userMessage.value);
    });

    // Enter key
    userMessage.addEventListener("keydown", (event) => {

        if (event.key === "Enter") {

            event.preventDefault();

            sendToMalkin(userMessage.value);
        }
    });

    // Suggested message buttons
    document.querySelectorAll(".suggestion-btn").forEach(button => {

        button.addEventListener("click", () => {

            const message = button.dataset.message;

            if (message) {
                sendToMalkin(message);
            }
        });
    });

    console.log("MALKIN AI chatbot connected! ❤️");

});

// Surprise Button
const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

if (surpriseBtn && surpriseMessage) {
    surpriseMessage.style.display = "none";

    surpriseBtn.addEventListener("click", function () {
        surpriseMessage.style.display = "block";
        surpriseBtn.textContent = "Surprise Opened! ❤️";
        
        surpriseMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}

// Celebrate Button
const celebrateBtn = document.getElementById("celebrateBtn");
const celebrationMessage = document.getElementById("celebrationMessage");

if (celebrateBtn && celebrationMessage) {
    celebrateBtn.addEventListener("click", function () {
        celebrationMessage.innerHTML = `
            <h2>🎉 Happy 6 Months, Angel! ❤️</h2>
            <p>Every moment is a beautiful memory.
            Here's to many more smiles and happiness! 💕</p>
            <div style="font-size:35px;">🎂 🎈 💗 🧸</div>
        `;

        celebrationMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}

const showReasonsBtn = document.getElementById("showReasons");
const reasonsContainer = document.getElementById("reasonsContainer");

const reasons = [
    "Your beautiful smile makes my day ❤️",
    "You make ordinary moments special.",
    "Your kindness is precious.",
    "You always bring happiness.",
    "You are one of a kind.",
    "Your cute little talks.",
    "You make me feel understood.",
    "Your caring nature.",
    "Your beautiful heart.",
    "You make life more colourful."
];

if (showReasonsBtn && reasonsContainer) {
    showReasonsBtn.addEventListener("click", function () {
        reasonsContainer.innerHTML = "";

        for (let i = 0; i < 100; i++) {
            const card = document.createElement("div");
            card.className = "reason-card";

            card.innerHTML = `
                <h3>Reason ${i + 1} 💗</h3>
                <p>${reasons[i % reasons.length]}</p>
            `;

            reasonsContainer.appendChild(card);
        }

        showReasonsBtn.textContent = "100 Reasons Opened ❤️";
    });
}
// Our Time Counter
// Yahan apni actual starting date set karna hai
const startDate = new Date("2026-05-29T00:00:00");

function updateOurTime() {
    const now = new Date();
    const difference = now - startDate;

    if (difference < 0) return;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}
updateOurTime();
setInterval(updateOurTime, 1000);

// Background Music
const backgroundMusic = document.getElementById("backgroundMusic");
const musicBtn = document.getElementById("musicBtn");

if (backgroundMusic && musicBtn) {
    musicBtn.addEventListener("click", async function () {
        if (backgroundMusic.paused) {
            try {
                await backgroundMusic.play();
                musicBtn.textContent = "⏸ Pause Music";
            } catch (error) {
                console.error("Music playback error:", error);
                musicBtn.textContent = "Music unavailable ❌";
            }
        } else {
            backgroundMusic.pause();
            musicBtn.textContent = "▶ Play Music";
        }
    });

    backgroundMusic.addEventListener("ended", function () {
        musicBtn.textContent = "▶ Play Music";
    });
}

