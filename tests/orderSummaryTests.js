import { renderOrderSummery } from '../scripts/checkout/orderSummary.js';
import { cart } from '../data/cart-class.js';

describe('test suit: renderOrderSummary', () => {

  const productId1 = 'lap-001';
  const productId2 = 'cpu-001';

  beforeEach(() => {
    document.querySelector('.js-test-container').innerHTML = `
      <div class="js-checkout-header"></div>
      <div class="js-order-summary"></div>
      <div class="js-payment-summary"></div>
    `;

    spyOn(localStorage, 'setItem');

    cart.cartItems = [
      { productId: productId1, quantity: 1, deliveryOptionId: '1' },
      { productId: productId2, quantity: 2, deliveryOptionId: '1' }
    ];

    renderOrderSummery();
  });

  afterEach(() => {
    document.querySelector('.js-test-container').innerHTML = '';
  });

  it('display the cart', () => {
    expect(document.querySelectorAll('.js-cart-item-container').length).toEqual(2);

    expect(document.querySelector(`.js-product-quantity-${productId1}`).innerText)
      .toContain('Quantity: 1');

    expect(document.querySelector(`.js-product-quantity-${productId2}`).innerText)
      .toContain('Quantity: 2');

    expect(document.querySelector(`.js-product-name-${productId1}`).innerText)
      .toEqual('ASUS ROG Strix G16 Gaming Laptop');

    expect(document.querySelector(`.js-product-name-${productId2}`).innerText)
      .toEqual('Intel Core i7-13700K Processor');

    expect(document.querySelector(`.js-product-price-${productId1}`).innerText)
      .toEqual('$1499.99');

    expect(document.querySelector(`.js-product-price-${productId2}`).innerText)
      .toEqual('$420.00');
  });

  it('removes a product', () => {
    document.querySelector(`.js-delete-link-${productId1}`).click();

    expect(document.querySelectorAll('.js-cart-item-container').length).toEqual(1);
    expect(document.querySelector(`.js-cart-item-container-${productId1}`)).toEqual(null);

    expect(cart.cartItems.length).toEqual(1);
    expect(cart.cartItems[0].productId).toEqual(productId2);
  });
});




describe('test suit: removeFromCart', () => {

  const productId1 = 'lap-001';

  beforeEach(() => {
    spyOn(localStorage, 'setItem');
  });

  it('remove a productId that is in cart', () => {
    cart.cartItems = [{
      productId: productId1,
      quantity: 1,
      deliveryOptionId: '1'
    }];

    cart.removeFromCart(productId1);

    expect(cart.cartItems.length).toEqual(0);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([]));
  });

  it('does nothing if product is not in cart', () => {
    cart.cartItems = [{
      productId: productId1,
      quantity: 1,
      deliveryOptionId: '1'
    }];

    cart.removeFromCart('does-not-exist');

    expect(cart.cartItems.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
  });
});




describe('test suit: update Delivery Option', () => {

  const productId1 = 'lap-001';

  beforeEach(() => {
    spyOn(localStorage, 'setItem');
  });

  it('updates the delivery option', () => {

    cart.cartItems = [{
      productId: productId1,
      quantity: 1,
      deliveryOptionId: '1'
    }];

    cart.updateDeliveryOption(productId1, '3');

    expect(cart.cartItems.length).toEqual(1);
    expect(cart.cartItems[0].deliveryOptionId).toEqual('3');

    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
      productId: productId1,
      quantity: 1,
      deliveryOptionId: '3'
    }]));
  });

  it('does nothing if product not in cart', () => {

    cart.cartItems = [{
      productId: productId1,
      quantity: 1,
      deliveryOptionId: '1'
    }];

    cart.updateDeliveryOption('does-not-exist', '3');

    expect(cart.cartItems.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(0);
  });

  it('does nothing if delivery option invalid', () => {

    cart.cartItems = [{
      productId: productId1,
      quantity: 1,
      deliveryOptionId: '1'
    }];

    cart.updateDeliveryOption(productId1, 'invalid');

    expect(cart.cartItems[0].deliveryOptionId).toEqual('1');
    expect(localStorage.setItem).toHaveBeenCalledTimes(0);
  });

});