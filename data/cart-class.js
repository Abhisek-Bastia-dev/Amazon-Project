import { addToCart } from './cart.js';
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
      productId:'lap-001',
      quantity:1,
      deliveryOptionId:'2'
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

}


const cart = new Cart('cart-oop');
const businessCart = new Cart('cart-business');

businessCart.addToCart('cpu-001');
//check instance of class

console.log(businessCart instanceof Cart);

console.log(cart);
console.log(businessCart);
