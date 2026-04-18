import {renderOrderSummery} from '../scripts/checkout/orderSummary.js';
import {loadFromStorage, cart, removeFromCart, updateDeliveryOption} from '../data/cart.js';

describe('test suit: renderOrderSummary',()=>{

  const productId1='lap-001';
  const productId2='cpu-001';

beforeEach(()=>{
   document.querySelector('.js-test-container').innerHTML=`<div class="js-checkout-header"></div><div class="js-order-summary"></div> <div class="js-payment-summary"></div>`;

   spyOn(localStorage,'setItem');
  
   spyOn(localStorage,'getItem').and.callFake(() => {
        return JSON.stringify([{
          productId:productId1,
          quantity:1,
          deliveryOptionId:'1'
        },{
          productId:productId2,
          quantity:2,
          deliveryOptionId:'1'
        }]);
      })
      loadFromStorage();

  renderOrderSummery();
});

afterEach(() => {
 document.querySelector('.js-test-container').innerHTML='';
});


it('display the cart',() => {
  expect(document.querySelectorAll('.js-cart-item-container').length).toEqual(2);
  expect(document.querySelector(`.js-product-quantity-${productId1}`).innerText).toContain('Quantity: 1');
  expect(document.querySelector(`.js-product-quantity-${productId2}`).innerText).toContain('Quantity: 2');
  expect(document.querySelector(`.js-product-name-${productId1}`).innerText).toEqual('ASUS ROG Strix G16 Gaming Laptop');
  expect(document.querySelector(`.js-product-name-${productId2}`).innerText).toEqual('Intel Core i7-13700K Processor');

   expect(document.querySelector(`.js-product-price-${productId1}`).innerText).toEqual('$1499.99');
  expect(document.querySelector(`.js-product-price-${productId2}`).innerText).toEqual('$420.00');


 
});
it('removes a product',() => {
  document.querySelector(`.js-delete-link-${productId1}`).click(); 
expect(document.querySelectorAll('.js-cart-item-container').length).toEqual(1);
expect(document.querySelector(`.js-cart-item-container-${productId1}`)).toEqual(null);
expect(document.querySelector(`.js-cart-item-container-${productId2}`)).not.toEqual(null);
expect(cart.length).toEqual(1);
expect(cart[0].productId).toEqual(productId2);
expect(document.querySelector(`.js-product-name-${productId2}`).innerText).toEqual('Intel Core i7-13700K Processor');

expect(document.querySelector(`.js-product-price-${productId2}`).innerText).toEqual('$420.00');
});
});


describe('test suit: removeFromCart',() => {
const productId1='lap-001';
  beforeEach(() => {
   spyOn(localStorage,'setItem');
  });

  afterEach(() => {
 document.querySelector('.js-test-container').innerHTML='';
});

it('remove a productId that is in cart',()=>{
spyOn(localStorage,'getItem').and.callFake(() => {
        return JSON.stringify([{
          productId:productId1,
          quantity:1,
          deliveryOptionId:'1'
        }]);
      })
      loadFromStorage();
      removeFromCart(productId1);
      expect(cart.length).toEqual(0);
expect(localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify([]));

expect(localStorage.setItem).toHaveBeenCalledTimes(1);

});

it('does nothing if product is not in cart',() => {
  spyOn(localStorage,'getItem').and.callFake(() => {
        return JSON.stringify([{
          productId:productId1,
          quantity:1,
          deliveryOptionId:'1'
        }]);
      })
      loadFromStorage();
      removeFromCart('does-not-exist');

      expect(cart.length).toEqual(1);
expect(localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify([{
          productId:productId1,
          quantity:1,
          deliveryOptionId:'1'
        }]));

expect(localStorage.setItem).toHaveBeenCalledTimes(1);
});
it('updates the delivery option',() => {
  document.querySelector('.js-test-container').innerHTML = `
    <div class="js-checkout-header"></div>
    <div class="js-order-summary"></div>
    <div class="js-payment-summary"></div>
  `;

  spyOn(localStorage,'getItem').and.callFake(() => {
    return JSON.stringify([{
      productId: productId1,
      quantity: 1,
      deliveryOptionId: '1'
    }]);
  });

  loadFromStorage();
  renderOrderSummery();

  document.querySelector(`.js-delivery-option-input-${productId1}-3`).click();

  expect(document.querySelector(`.js-delivery-option-input-${productId1}-3`).checked).toEqual(true);
  expect(cart.length).toEqual(1);
  expect(cart[0].productId).toEqual(productId1);
  expect(cart[0].deliveryOptionId).toEqual('3');
  expect(document.querySelector('.js-payment-summary-shipping').innerText).toEqual('$9.99');
  expect(document.querySelector('.js-payment-summary-total').innerText).toEqual('$1660.98');
});
});

describe('test suit: update Delivery Option',() =>{
  beforeEach(() => {
    spyOn(localStorage,'setItem');
  });
  it('updates the delivery option',() => {
    spyOn(localStorage,'getItem').and.callFake(() => {
    return JSON.stringify([{
      productId:'lap-001',
      quantity: 1,
      deliveryOptionId: '1'
    }]);
  });
  loadFromStorage();

  updateDeliveryOption('lap-001','3');
  expect(cart.length).toEqual(1);
  expect(cart[0].quantity).toEqual(1);
  expect(cart[0].deliveryOptionId).toEqual('3');
  expect(localStorage.setItem).toHaveBeenCalledTimes(1);
  expect(localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify([{
    productId:'lap-001',
    quantity:1,
    deliveryOptionId:'3'
  }]));
  });

  it('does nothing if the product is not in the cart',() => {
    spyOn(localStorage,'getItem').and.callFake(() => {
      return JSON.stringify([{
         productId:'lap-001',
      quantity: 1,
      deliveryOptionId: '1'
      }]);
    });
    loadFromStorage();
     updateDeliveryOption('does-not-exist', '3');
     expect(cart.length).toEqual(1);
     expect(cart[0].productId).toEqual('lap-001');
     expect(cart[0].quantity).toEqual(1);
     expect(cart[0].deliveryOptionId).toEqual('1');
     expect(localStorage.setItem).toHaveBeenCalledTimes(0);
  });
  it('dose nothing if the delivery option dose on exist',()=>{
    spyOn(localStorage,'getItem').and.callFake(() => {
      return JSON.stringify([{
         productId:'lap-001',
      quantity: 1,
      deliveryOptionId: '1'
      }]);
    });
    loadFromStorage();
    updateDeliveryOption('lap-001', 'does-not-exist');
     expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual('lap-001');
    expect(cart[0].quantity).toEqual(1);
    expect(cart[0].deliveryOptionId).toEqual('1');
    expect(localStorage.setItem).toHaveBeenCalledTimes(0);
  });
});
