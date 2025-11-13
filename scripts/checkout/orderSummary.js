
import {cart, removeFromCart, updateDeliveryOption} from '../../data/cart.js';
import { products } from '../../data/products.js';
import { formatCurrency } from '../utils/money.js';
import {hello} from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import {deliveryOptions} from '../../data/deliveryOptions.js';

export function renderOrderSummary(containerSelector = '.js-order-summary') {
  hello();
  const today = dayjs();

  let cartSummaryHTML = '';

  cart.forEach((cartItem) => {
      const productId = cartItem.productId;

      const matchingItem = products.find((p) => p.id === productId);

      if (!matchingItem) {
        console.warn('Product not found for cart item', cartItem);
        return;
      }

      const deliveryOptionId = cartItem.deliveryOptionsId;

      let deliveryOption;
      deliveryOptions.forEach((option) => {
        if(option.id === deliveryOptionId) {
          deliveryOption = option;
        }
      });

      const displayDeliveryDays = deliveryOption ? deliveryOption.deliveryDays : 7;
      const displayDeliveryDate = today.add(displayDeliveryDays, 'days').format('dddd, MMMM D');

      cartSummaryHTML += `
       <div class="cart-item-container js-cart-item-container-${matchingItem.id}">
        <div class="delivery-date">
            Delivery date: ${displayDeliveryDate}
        </div>

        <div class="cart-item-details-grid">
            <img class="product-image"
            src="${matchingItem.image}" alt="${matchingItem.name}">

            <div class="cart-item-details">
              <div class="product-name">
                  ${matchingItem.name}
              </div>
              <div class="product-price">
               ${formatCurrency(matchingItem.priceCents)}
              </div>
              <div class="product-quantity">
                  <span>
                  Quantity: <span class="quantity-label">${cartItem.quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary">
                  Update
                  </span>
                  <span class="delete-quantity-link link-primary js-delete-link" data-product-id="${matchingItem.id}">
                  Delete
                  </span>
              </div>
            </div>

            <div class="delivery-options">
              <div class="delivery-options-title">
                  Choose a delivery option:
              </div>
              ${deliveryOptionsHTML(matchingItem, deliveryOptionId)}
            </div>
        </div>
       </div>
      `;
  });

  const orderSummaryEl = document.querySelector(containerSelector);
  if (orderSummaryEl) {
    orderSummaryEl.innerHTML = cartSummaryHTML;
  } else {
    console.warn('No .js-order-summary element found in DOM');
    return;
  }

  document.querySelectorAll('.js-delete-link')
  .forEach((link) => {
      link.addEventListener('click', () => {
         const productId = link.dataset.productId;
         removeFromCart(productId);

         const container = document.querySelector(`.js-cart-item-container-${productId}`);
          if (container) container.remove();
      });
  });

  document.querySelectorAll('.delivery-option-input').forEach((input) => {
    input.addEventListener('change', (event) => {
      const inputEl = event.currentTarget;
      const optionContainer = inputEl.closest('.js-delivery-option');
      if (!optionContainer) return;

      const productId = optionContainer.dataset.productId;
      const deliveryOptionsId = optionContainer.dataset.deliveryOptionsId;

      updateDeliveryOption(productId, deliveryOptionsId);

      const cartItemContainer = inputEl.closest('.cart-item-container');
      if (cartItemContainer) {
        const deliveryDateEl = cartItemContainer.querySelector('.delivery-date');
        const option = deliveryOptions.find(o => o.id === deliveryOptionsId);
        if (deliveryDateEl && option) {
          const newDate = dayjs().add(option.deliveryDays, 'days').format('dddd, MMMM D');
          deliveryDateEl.innerText = `Delivery date: ${newDate}`;
        }
      }
    });
  });

  function deliveryOptionsHTML(matchingItem, selectedDeliveryOptionId) {
    let html = '';

    deliveryOptions.forEach((option, index) => {
        const dateString = dayjs().add(option.deliveryDays, 'days').format('dddd, MMMM D');
        const priceString = option.priceCents === 0 ?
          'FREE Shipping' : `$${formatCurrency(option.priceCents)}`;

        html += `
          <div class="delivery-option js-delivery-option" 
            data-product-id="${matchingItem.id}"
            data-delivery-options-id="${option.id}">
            <input type="radio"
              id="delivery-${matchingItem.id}-${index}"
              class="delivery-option-input"
              name="delivery-option-${matchingItem.id}"
              ${option.id === selectedDeliveryOptionId ? 'checked' : ''}>
            <label for="delivery-${matchingItem.id}-${index}">
              <div>
                <div class="delivery-option-date">
                    ${dateString}
                </div>
                <div class="delivery-option-price">
                   ${priceString}
                </div>
              </div>
            </label>
          </div>
        `;
    });

    return html;
  }
}
