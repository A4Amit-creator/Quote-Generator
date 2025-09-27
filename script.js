// Selecting all the necessary HTML elements
const quoteText = document.querySelector(".quote"),
      authorName = document.querySelector(".author .name"),
      quoteBtn = document.querySelector("button"),
      soundBtn = document.querySelector(".sound"),
      copyBtn = document.querySelector(".copy");

// --- Main Function to Get a Random Quote ---
async function randomQuote() {
    quoteBtn.innerText = "Loading Quote...";
    try {
        const response = await fetch("https://dummyjson.com/quotes/random");
        const result = await response.json();

        // The data is in result.quote and result.author
        quoteText.innerText = result.quote;
        authorName.innerText = result.author;

        quoteBtn.innerText = "New Quote";
    } catch (error) {
        quoteText.innerText = "Could not fetch a quote. Please try again later.";
        authorName.innerText = "Error";
        console.error("Failed to fetch quote:", error);
        quoteBtn.innerText = "New Quote";
    }
}


// --- Event Listeners ---

// 1. Text-to-Speech for the sound button
soundBtn.addEventListener("click", () => {
    // Create a new speech synthesis utterance
    // It combines the quote text and the author's name for a more natural speech
    let utterance = new SpeechSynthesisUtterance(`${quoteText.innerText} by ${authorName.innerText}`);
    speechSynthesis.speak(utterance); // Speak the text
});

// 2. Copy to Clipboard for the copy button
copyBtn.addEventListener("click", () => {
    // Use the modern Navigator Clipboard API to write the quote text
    navigator.clipboard.writeText(quoteText.innerText);
    alert("Quote copied to clipboard!"); // Optional: notify the user
});

// 3. Get a new quote when the "New Quote" button is clicked
quoteBtn.addEventListener("click", randomQuote);

// Optional: Load an initial quote when the page loads
document.addEventListener("DOMContentLoaded", randomQuote);