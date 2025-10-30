const flashcards = [
    { term: "HTML", definition: "HyperText Markup Language" },
    { term: "CSS", definition: "Cascading Style Sheets" },
    { term: "JavaScript", definition: "Programming language of the web" }
];

// You can use flashcards.length to get the length of the array

// These two variables will come in handy
let currentIndex = 0;
let showingTerm = true;

// Start with this function to simply display the card
function displayCard() {
    let cardCont = document.getElementById("card-content");
    let currCard = flashcards[currentIndex];

    if (showingTerm) {
        cardCont.textContent = currCard.term;
    } else {
        cardCont.textContent = currCard.definition;
    }
}

document.getElementById('flashcard').addEventListener('click', function() {
    showingTerm = !showingTerm;
    displayCard();
})
document.getElementById('prev-btn').addEventListener('click', function() {
    currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
    showingTerm = true;
    displayCard();
})
document.getElementById('next-btn').addEventListener('click', function() {
    currentIndex = (currentIndex + 1) % flashcards.length;
    showingTerm = true;
    displayCard();
})
document.getElementById('add-card-btn').addEventListener('click', function() {
    const newTerm = document.getElementById('new-term').value.trim();
    const newDef = document.getElementById('new-definition').value.trim();
    if (newTerm && newDef) {
        flashcards.push({term: newTerm, definition: newDef});
        document.getElementById('new-term').value = '';
        document.getElementById('new-definition').value = '';
        currentIndex = flashcards.length - 1;
        showingTerm = true;
        displayCard();
    } else {
        alert('Please enter both a term and definition');
    }
})
// The rest of the code you will write is apart of event listeners

// This line will display the card when the page ts refreshed
window.onload = displayCard;
