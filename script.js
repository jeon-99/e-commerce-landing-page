// Variable to keep track of total items in the cart
let totalCartItems = 0;

/**
 * Function called when a user clicks "Add to Cart"
 * @param {string} productName - The name of the clicked item
 * @param {number} price - The item price
 */
function addToCart(productName, price) {
  // 1. Increment cart counter
  totalCartItems++;

  // 2. Update the counter number in the navigation bar
  const cartCountElement = document.getElementById('cartCount');
  if (cartCountElement) {
    cartCountElement.textContent = totalCartItems;
  }

  // 3. Show a popup toast message
  showToast(`Added "${productName}" ($${price}) to your cart!`);
}

/**
 * Helper function to show a temporary alert popup (Toast)
 * @param {string} message - Text message to show
 */
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  // Hide the toast after 3 seconds
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// Event listener for the Cart button in the navbar
document.getElementById('cartBtn').addEventListener('click', () => {
  if (totalCartItems === 0) {
    alert('Your cart is currently empty! Add some items first.');
  } else {
    alert(`You have ${totalCartItems} item(s) in your cart.`);
  }
});

// Event listener for the newsletter form
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault(); // Prevents the page from refreshing

  const emailInput = document.getElementById('emailInput');
  const formMsg = document.getElementById('formMsg');

  // Display success confirmation message
  formMsg.textContent = '🎉 Thank you! Check your inbox for your 10% discount code.';
  emailInput.value = ''; // Clear input field
});