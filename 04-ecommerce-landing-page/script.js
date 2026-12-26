
// Get all Add to Cart buttons
const cartButtons = document.querySelectorAll(".add-to-cart");

// Get cart count element
const cartCount = document.getElementById("cart-count");

// Start cart count from zero
let count = 0;

// Add click event to every button
cartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Increase cart count
        count++;

        // Update cart count on website
        cartCount.textContent = count;

        // Show confirmation
        alert("Product added to cart successfully!");

    });

});
