import { addToCart } from './cart.js';
import {validDeliveryOption} from './deliveryOptions.js';

function Cart(localStorageKey){
   const cart = {
  cartItems: undefined,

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
  },

 loadFromStorage(){
   this.cartItems = JSON.parse(localStorage.getItem('localStorageKey'))||[{
      productId:'lap-001',
      quantity:1,
      deliveryOptionId:'2'
   }];

  },

  saveToStorage() {
  localStorage.setItem('localStorageKey', JSON.stringify(this.cartItems));
  },

  calculateCartQuantity(){
  let cartQuantity = 0;
  this.cartItems.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });
  return cartQuantity;
  },

  removeFromCart(productId){
  const newCart = [];
  this.cartItems.forEach((cartItem) => {
    if(cartItem.productId !== productId){
      newCart.push(cartItem);
    }
    });
  this.cartItems = newCart;
  this.saveToStorage();
  },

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
  },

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

};

return cart;
}



const cart = Cart();
const businessCart = Cart();
cart.loadFromStorage();
businessCart.loadFromStorage();
businessCart.addToCart('cpu-001');
console.log(cart);
console.log(businessCart);


































