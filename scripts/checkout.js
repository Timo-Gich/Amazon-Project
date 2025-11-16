// Entry point for the checkout page. Import renderer helpers and run them
// to populate the order and payment summary UI.
import {renderOrderSummary} from './checkout/orderSummary.js';
import {renderPaymentSummary} from './checkout/paymentSummary.js';
import { loadProducts } from '../data/products.js';
// import '../data/cart-class.js';
// import '../data/backend-practice.js';
loadProducts(() => {
renderOrderSummary();
renderPaymentSummary();
});
