// HashmiMart Customer Reviews System

const reviewForm = document.getElementById("review-form");
const reviewsContainer = document.getElementById("reviews-container");

let reviews = JSON.parse(localStorage.getItem("hashmiReviews")) || [];

// Display Reviews

function showReviews() {

    reviewsContainer.innerHTML = "<h3>What Customers Say</h3>";

    if (reviews.length === 0) {
        reviewsContainer.innerHTML += "<p>No reviews yet. Be the first!</p>";
        return;
    }

    reviews.forEach(function(review) {

        const card = document.createElement("div");
        card.className = "review-card";

        const name = document.createElement("h4");
        name.textContent = review.name;

        const stars = document.createElement("p");
        stars.className = "review-stars";
        stars.textContent = "⭐".repeat(review.rating);

        const message = document.createElement("p");
        message.textContent = review.message;

        card.appendChild(name);
        card.appendChild(stars);
        card.appendChild(message);

        reviewsContainer.appendChild(card);

    });

}

// Submit Review

reviewForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("review-name").value;
    const rating = Number(document.getElementById("review-rating").value);
    const message = document.getElementById("review-message").value;

    const newReview = {
        name: name,
        rating: rating,
        message: message
    };

    reviews.push(newReview);

    localStorage.setItem("hashmiReviews", JSON.stringify(reviews));

    reviewForm.reset();

    showReviews();

    alert("Thank you! Your review has been submitted.");

});

// Show Saved Reviews

showReviews();