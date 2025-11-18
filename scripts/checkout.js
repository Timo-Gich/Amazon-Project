// Entry point for the checkout page. Import renderer helpers and run them
// to populate the order and payment summary UI.
import {renderOrderSummary} from './checkout/orderSummary.js';
import {renderPaymentSummary} from './checkout/paymentSummary.js';
import { loadProducts, loadProductsFetch} from '../data/products.js';
import {loadCart} from '../data/cart.js';
// import '../data/cart-class.js';
// import '../data/backend-practice.js';

async function loadPage() {

    await loadProductsFetch();

  await new Promise((resolve) => {
        loadProducts(() => {
            resolve();
        });
    });

    renderOrderSummary();
    renderPaymentSummary();

}
loadPage();

/*
Promise.all([
loadProductsFetch(),
new Promise((resolve) => {
    loadProducts(() => {
        resolve();
    });
})
]).then((values) => {
    console.log(values);
    renderOrderSummary();
    renderPaymentSummary();
});

/*
new Promise((resolve) => {
    loadProducts(() => {
        resolve();
    });
}).then(() => {
    return new Promise((resolve) => {
           loadCart(() => {
            resolve();
           });
    });
 
}).then(() => {
     renderOrderSummary();
     renderPaymentSummary();
});
*/

/*
loadProducts(() => {
 loadCart(() => {
    renderOrderSummary();
    renderPaymentSummary();
});
});
*/