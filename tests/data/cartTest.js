import {addToCart, cart, loadFromStorage} from '../../data/cart.js';

describe('test suit: add to cart',() => {
  it('add an existing product to cart',() => {
    spyOn(localStorage,'setItem');
    spyOn(localStorage,'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId:'lap-001',
        quantity:1,
        deliveryOptionId:'1'
      }]);
    })
    loadFromStorage();
    expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual('lap-001');
    expect(cart[0].quantity).toEqual(1);
    expect(cart[0].deliveryOptionId).toEqual('1');
  });
  it('add products that not exist',() => {
     spyOn(localStorage,'setItem');
    spyOn(localStorage,'getItem').and.callFake(() => {
      return JSON.stringify([]);
    });
    loadFromStorage();
    console.log(localStorage.getItem('cart'));
     addToCart('lap-001',1);
    expect(cart.length).toEqual(1);
   
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);

    expect(cart[0].productId).toEqual('lap-001');
    expect(cart[0].quantity).toEqual(1);
  });
});