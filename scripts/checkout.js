import {renderOrderSummery} from './checkout/orderSummary.js';
import { renderPaymentSummary } from './checkout/paymentSummary.js';
import { renderCheckoutHeader } from './checkout/checkoutHeader.js';
//import '../data/cart-class.js';
//import '../data/car.js'
//import '../data/backend-practice.js';
import {loadProductsFetch} from '../data/products.js';
import { loadCart } from '../data/cart-class.js'

Promise.all([
  loadProductsFetch(),
  new Promise((resolve) => {
  loadCart(() => {
    resolve();
    console.log('cart finish');
  });
})
]).then(() => {
  renderOrderSummery();
  renderPaymentSummary();
  renderCheckoutHeader();
  console.log('2nd step');
})


/*
//Promise All
Promise.all([
  new Promise((resolve) => {
  loadProducts(() => {
    resolve();
    console.log('finish respond');
  });
}),
new Promise((resolve) => {
  loadCart(() => {
    resolve();
    console.log('cart finish');
  });
})
]).then(() => {
  renderOrderSummery();
  renderPaymentSummary();
  renderCheckoutHeader();
  console.log('2nd step');
})
*/

/*
//first promise
new Promise((resolve) => {
  loadProducts(() => {
    resolve();
    console.log('finish respond');
  });
})
.then(() => {
  return new Promise((resolve) => {
    loadCart(()=>{
      resolve('this is step-2 going for next step');
      console.log('2nd step');
    });
  });
})
.then((values) => {
  renderOrderSummery();
  renderPaymentSummary();
  renderCheckoutHeader();
  console.log('3rd step '+values);
})
*/
/*loadProducts(() => {
  renderOrderSummery();
  renderPaymentSummary();
  renderCheckoutHeader();
});
*/
