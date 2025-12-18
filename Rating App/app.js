const container = document.querySelector('.container');
const container2 = document.querySelector('.container2');
const ratingButtons = document.querySelectorAll('.rating');
const submitButton = document.getElementById('submit-btn');
const selectedRatingDiv = document.querySelector('.selected-rating');


let selectedRating = null;

for (const button of ratingButtons) {
    button.addEventListener('click', () => {
        selectedRating = button.textContent;
        button.style.backgroundColor = 'hsla(24, 56%, 97%, 1.00)';
        button.style.color = 'hsla(37, 100%, 53%, 1.00)';
        selectedRatingDiv.textContent = `You selected ${selectedRating} out of 5`;
    });
};

submitButton.addEventListener('click', () => {
    if (selectedRating) {
        container.style.display = 'none';
        container2.style.display = 'block';
    }

    else {
        alert('Please select a rating before submitting.');
    }
});