// Core page script for the amazon product listing page.
// - Renders the product grid from `products`
// - Wires the Add to Cart buttons to the cart API
import {cart, addToCart} from '../data/cart.js';
import {products, loadProducts} from '../data/products.js';
import {formatCurrency} from './utils/money.js';

loadProducts(renderProductsGrid);

function renderProductsGrid() {
    // Build the HTML for the product grid. This file creates a static
    // representation by concatenating strings; a small template/renderer would
    // be a possible improvement but this keeps the demo simple.
    let productsHTML = '';

    products.forEach((product) => {
      productsHTML += `
        <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="${product.getStarsUrl()}">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
          ${product.getPrice()}
          </div>

          <div class="product-quantity-container">
            <select>
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          ${product.extraInfoHTML()}

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart"
          data-product-id="${product.id}">
            Add to Cart
          </button>
        </div>
      `;
    });

    // Inject into the DOM. The page must include an element with .js-products-grid
    // for this to succeed.
    document.querySelector('.js-products-grid').innerHTML = productsHTML;

    // Update the cart quantity indicator by summing cart item quantities.
    function updateCartQuantity() {
      let cartQuantity = 0;

      cart.forEach((cartItem) => {
        cartQuantity += cartItem.quantity;
      });

      // Update the UI element that displays the current cart count.
      document.querySelector('.js-cart-quantity')
        .innerHTML = cartQuantity;
    }

    // Wire add-to-cart buttons after we injected HTML. Each button stores the
    // product id in a data attribute which we pass to the cart API.
    document.querySelectorAll('.js-add-to-cart')
      .forEach((button) => {
        button.addEventListener('click', () => {
          const productId = button.dataset.productId;
          addToCart(productId);
          updateCartQuantity();
        });
      });
}