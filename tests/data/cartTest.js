import {addToCart, cart, loadFromStorage} from '../../data/cart.js';

describe('test suit: add to cart',() => {
  beforeEach(() => {
spyOn(localStorage,'setItem');
  });
  it('add an existing product to cart',() => {
    
    spyOn(localStorage,'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId:'lap-001',
        quantity:1,
        deliveryOptionId:'1'
      }]);
    })
    loadFromStorage();
    addToCart('lap-001',1);
    expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual('lap-001');
    expect(cart[0].quantity).toEqual(2);
    expect(cart[0].deliveryOptionId).toEqual('1');
    expect(localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify([{
        productId:'lap-001',
        quantity:2,
        deliveryOptionId:'1'
      }]));
  });
  it('add products that not exist',() => {
     
    spyOn(localStorage,'getItem').and.callFake(() => {
      return JSON.stringify([]);
    });
    loadFromStorage();
   
     addToCart('lap-001',1);
    expect(cart.length).toEqual(1);
   
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);

    expect(localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify([{
        productId:'lap-001',
        quantity:1,
        deliveryOptionId:'1'
      }]));

    expect(cart[0].productId).toEqual('lap-001');
    expect(cart[0].quantity).toEqual(1);
  });
});