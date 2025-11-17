// In-memory representation of the shopping cart.
// `cart` is exported so UI code and tests can read it directly.
export let cart;

// Load initial state from localStorage immediately on module import.
// This keeps the module self-initializing for demo/test use.
loadFromStorage();

/**
 * Load the cart from localStorage. If no cart is present, initialize
 * with a small default set of items (useful for demo pages).
 */
export function loadFromStorage() {
  cart = JSON.parse(localStorage.getItem('cart'));

  if (!cart) {
    // Default demo cart -- replaced when user interacts with the app
    cart = [{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 2,
      deliveryOptionId: '1'
    }, {
      productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity: 1,
      deliveryOptionId: '2'
    }];
  }

}

// Persist the current in-memory cart to localStorage.
function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

/**
 * Add one unit of a product to the cart. If the product already exists
 * in the cart, its quantity is incremented.
 * @param {string} productId
 */
export function addToCart(productId) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  if (matchingItem) {
    // increase quantity for existing cart item
    matchingItem.quantity += 1;
  } else {
    // push a new cart entry with default delivery option
    cart.push({
      productId: productId,
      quantity: 1,
      deliveryOptionId: '1'
    });
  }

  saveToStorage();
}

/**
 * Remove a product from the cart entirely.
 * @param {string} productId
 */
export function removeFromCart(productId) {
  const newCart = [];

  cart.forEach((cartItem) => {
    if (cartItem.productId !== productId) {
      newCart.push(cartItem);
    }
  });

  cart = newCart;

  saveToStorage();
}

/**
 * Update the selected delivery option for a cart item and persist.
 * @param {string} productId
 * @param {string} deliveryOptionId
 */
export function updateDeliveryOption(productId, deliveryOptionId) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  matchingItem.deliveryOptionId = deliveryOptionId;

  saveToStorage();
}

export function loadCart(fun) {
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load', () => {
   console.log(xhr.response)
console.log('loaded products');

fun();
  });


  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send();

}