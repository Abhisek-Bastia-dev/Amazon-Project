import {renderOrderSummery} from './checkout/orderSummary.js';
import { renderPaymentSummary } from './checkout/paymentSummary.js';
import { renderCheckoutHeader } from './checkout/checkoutHeader.js';
//import '../data/cart-class.js';
//import '../data/car.js'
//import '../data/backend-practice.js';
import {loadProductsFetch} from '../data/products.js';
//import { loadCartFetch } from '../data/cart-class.js'

async function loadPage(){
  try{
    //throw 'error';
     await loadProductsFetch();

     //await loadCartFetch();
    
      //await Promise.all([
       // loadProductsFetch(),
        //loadCartFetch()
      //]);

  /*new Promise((resolve, reject) => {
    //throw 'error3';
    loadCart(() => {
      //reject('error4')
      resolve();
    });
  });*/

  }catch(error){
    console.log('Unexpected error. Please try again later.');
  }
  
  renderOrderSummery();
  renderPaymentSummary();
  renderCheckoutHeader();
  console.log('page loaded');
}
loadPage();



/*
//async
async function loadPage(){
  console.log('page loaded');
  return 'value1';
}
loadPage().then((value1) => {console.log(value1)});
*/


/*
//alternate
function loadPageTwo(){
  return new Promise((resolve) => {
    console.log('loaded page');
    resolve('pass value2');
  }).then((value2) => {
    console.log(value2);
  });
}
loadPageTwo();
*/


/*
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
*/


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
