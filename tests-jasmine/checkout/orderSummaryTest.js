import { renderOrderSummary } from "../../scripts/checkout/orderSummary.js";
import {loadFromStorage, cart} from "../../data/cart.js";
import * as productsModule from "../../data/products.js";


describe('test suite: renderOrderSummary', () => {
    it('displays the cart', () => {
        document.querySelector('.js-test-container').innerHTML = `
        <div class = "js-order-summary"></div>
        <div class = "js-payment-summary"></div>
        `;
        const productId1 =  'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
        const productId2 =  '15b6fc6f-327a-4ec4-896f-486349e85a3d';
        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([{
    productId: productId1,
    quantity: 2,
    deliveryOptionId: '1'
  }, {
    productId: productId2,
    quantity: 1,
    deliveryOptionId: '2'
  }]);
        });
        // prevent tests from failing when code calls localStorage.setItem
        spyOn(localStorage, 'setItem').and.callFake(() => {});

        // ensure getProduct returns minimal product objects used by renderOrderSummary
        spyOn(productsModule, 'getProduct').and.callFake((id) => {
          if (id === productId1) {
            return {
              id: productId1,
              image: 'images/products/athletic-cotton-socks-6-pairs.jpg',
              name: 'Test product 1',
              priceCents: 1090
            };
          }
          if (id === productId2) {
            return {
              id: productId2,
              image: 'images/products/intermediate-composite-basketball.jpg',
              name: 'Test product 2',
              priceCents: 2095
            };
          }
          return null;
        });
        
        loadFromStorage();

        renderOrderSummary();

       expect( 
        document.querySelectorAll('.js-cart-item-container').length
       ).toEqual(2);
       expect(
       document.querySelector(`.js-product-quantity-${productId1}`).innerText
       ).toContain('Quantity: 2');

        expect(
       document.querySelector(`.js-product-quantity-${productId2}`).innerText
       ).toContain('Quantity: 1');
    });

  it('removes a product', () => {
    spyOn(localStorage, 'setItem');


    document.querySelector('.js-test-container').innerHTML = `
    <div class = "js-order-summary"></div>
    <div class = "js-payment-summary"></div>
    `;
        const productId1 =  'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
        const productId2 =  '15b6fc6f-327a-4ec4-896f-486349e85a3d';
        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([{
    productId: productId1,
    quantity: 2,
    deliveryOptionId: '1'
  }, {
    productId: productId2,
    quantity: 1,
    deliveryOptionId: '2'
  }]);
        });
        spyOn(localStorage, 'setItem').and.callFake(() => {});

        // stub getProduct for this test too
        spyOn(productsModule, 'getProduct').and.callFake((id) => {
          if (id === productId1) return { id: productId1, image: '', name: 'p1', priceCents: 100 };
          if (id === productId2) return { id: productId2, image: '', name: 'p2', priceCents: 200 };
          return null;
        });
        
        loadFromStorage();

        renderOrderSummary();

        document.querySelector(`.js-delete-link-${productId1}`).click();
         expect( 
        document.querySelectorAll('.js-cart-item-container').length
       ).toEqual(1);
      expect( 
        document.querySelector(`.js-cart-item-container-${productId1}`)
      ).toEqual(null);

       expect( 
        document.querySelector(`.js-cart-item-container-${productId2}`)
      ).not.toEqual(null);
expect(cart.length).toEqual(1);
expect(cart[0].productId).toEqual(productId2);
    });
});