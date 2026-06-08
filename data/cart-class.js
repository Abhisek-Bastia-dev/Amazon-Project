
import {validDeliveryOption} from './deliveryOptions.js';

class Cart{

  cartItems;
  #localStorageKey;

  constructor(localStorageKey){
    this.#localStorageKey = localStorageKey;

    this.#loadFromStorage();
  };

  addToCart(productId,quantity){
    let matchingItem ;
    this.cartItems.forEach((cartItem) => {
       
      if(productId === cartItem.productId){
        matchingItem = cartItem;
      };
    });
   
       if(matchingItem){
        matchingItem.quantity+= quantity;
      }else{
    this.cartItems.push({
      productId,
      quantity,
      deliveryOptionId:'1'
    });
    }
     this.saveToStorage();
  }

 #loadFromStorage(){
   this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey))||[{
    productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
    quantity:1,
    deliveryOptionId:'1'
   }];

  }

  saveToStorage() {
  localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
  }

  calculateCartQuantity(){
  let cartQuantity = 0;
  this.cartItems.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });
  return cartQuantity;
  }

  removeFromCart(productId){
  const newCart = [];
  this.cartItems.forEach((cartItem) => {
    if(cartItem.productId !== productId){
      newCart.push(cartItem);
    }
    });
  this.cartItems = newCart;
  this.saveToStorage();
  }

  updateQuantity(productId,newQuantity){
  let matchingItem ;

  this.cartItems.forEach((cartItem) => {
    if(cartItem.productId === productId){
      matchingItem=cartItem;
    }
  });
  if(!matchingItem){return};
  matchingItem.quantity = newQuantity;
  this.saveToStorage();
  }

  updateDeliveryOption(productId,deliveryOptionId){
  let matchingItem ;
    this.cartItems.forEach((cartItem) => {
       
      if(productId === cartItem.productId){
        matchingItem = cartItem; 
      };
    });
       if (!matchingItem) {
    return;
  }
  if(!validDeliveryOption(deliveryOptionId)){
    return;
  }
    matchingItem.deliveryOptionId = deliveryOptionId;
    this.saveToStorage();
  }

  // Extra feature: make the cart empty after creating an order.

  resetCart(){
    this.cartItems = [];
    this.saveToStorage();
  }

}


export const cart = new Cart('cart');
//const businessCart = new Cart('cart-business');

//businessCart.addToCart('cpu-001');
//check instance of class


//load cart from backend 
export async function loadCartFetch(){
  const response = await fetch('https://supersimplebackend.dev/cart');
  const text = await response.text();
  console.log(text);
  return text;
}

export function loadCart(fun){
const xhr = new XMLHttpRequest();

xhr.addEventListener('load',() => {
  console.log(xhr.response);
  fun();
});

xhr.open('GET','https://supersimplebackend.dev/cart');
xhr.send();
}

