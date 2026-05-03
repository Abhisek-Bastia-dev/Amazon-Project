import {cart} from '../../data/cart-class.js';
import {loadProductsFetch} from '../../data/products.js';
describe('test suit: add to cart',() => {
  let productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';

  beforeAll((done) => {
    loadProductsFetch().then(() => {
      done();
    });
  });
  beforeEach(() => {
spyOn(localStorage,'setItem');
  });
  it('add an existing product to cart',() => {
    
    // spyOn(localStorage,'getItem').and.callFake(() => {
    //   return JSON.stringify([{
    //     productId:'lap-001',
    //     quantity:1,
    //     deliveryOptionId:'1'
    //   }]);
    // })
    // loadFromStorage();
  
    cart.cartItems = [{
          productId: productId1,
          quantity: 1,
          deliveryOptionId: '1'
        }];
    cart.addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6',1);
    expect(cart.cartItems.length).toEqual(1);
    expect(cart.cartItems[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.cartItems[0].quantity).toEqual(2);
    expect(cart.cartItems[0].deliveryOptionId).toEqual('1');
    expect(localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify([{
        productId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity:2,
        deliveryOptionId:'1'
      }]));
  });
  it('add products that not exist',() => {
     
    // spyOn(localStorage,'getItem').and.callFake(() => {
    //   return JSON.stringify([]);
    // });
    // loadFromStorage();

    cart.cartItems = [];
   
     cart.addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6',1);
    expect(cart.cartItems.length).toEqual(1);
   
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);

    expect(localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify([{
        productId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity:1,
        deliveryOptionId:'1'
      }]));

    expect(cart.cartItems[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.cartItems[0].quantity).toEqual(1);
  });
});

/* 
beforeEach(() => {

  // ✅ Setup DOM
  document.querySelector('.js-test-container').innerHTML = `
    <div class="js-checkout-header"></div>
    <div class="js-order-summary"></div>
    <div class="js-payment-summary"></div>
  `;

  spyOn(localStorage, 'setItem');

  // ✅ Clear old products
  products.length = 0;

  // ✅ Add mock products using class
  products.push(
    new Product({
      id: 'lap-001',
      image: 'test.jpg',
      name: 'Test Laptop',
      rating: { stars: 4.5, count: 100 },
      priceCents: 10000
    }),
    new Product({
      id: 'cpu-001',
      image: 'test.jpg',
      name: 'Test CPU',
      rating: { stars: 4, count: 50 },
      priceCents: 20000
    })
  );

  // ✅ Setup cart
  cart.cartItems = [
    { productId: 'lap-001', quantity: 1, deliveryOptionId: '1' },
    { productId: 'cpu-001', quantity: 2, deliveryOptionId: '1' }
  ];

  renderOrderSummery();
});
*/