import {validDeliveryOption} from './deliveryOptions.js';
export let cart;

loadFromStorage();


export function addToCart(productId,quantity){
    let matchingItem ;//undefined
    cart.forEach((cartItem) => {
       // STEP 1: Find item /matching Item
      if(productId === cartItem.productId){//check id === productName
        matchingItem = cartItem; //assign
      };
    });
   
    //removing get quantity ui
    
    // STEP 2: Decide
       if(matchingItem){
        matchingItem.quantity+= quantity;//if present before increase quantity
      }else{
    cart.push({
      productId,
      quantity,
      deliveryOptionId:'1'
    });
  }
  saveToStorage();
}

export function loadFromStorage(){
   cart= JSON.parse(localStorage.getItem('cart'))||[{
      productId:'lap-001',
      quantity:1,
      deliveryOptionId:'2'
    }];

};


function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

export function calculateCartQuantity(){
let cartQuantity = 0;
cart.forEach((cartItem) => {//cart is an array of objects we loop through it and access the quantity with in cart. 
// add cartQuantity+quantity, increase the quantity.
  cartQuantity += cartItem.quantity;
});
return cartQuantity;
};


export function removeFromCart(productId){
  const newCart = [];
  cart.forEach((cartItem) => {
    if(cartItem.productId !== productId){//skip those items those are clicked
      newCart.push(cartItem);
    }
  });
  cart = newCart;
//re-assign but reference used
  saveToStorage();
  //Replaces the old value with the new value,Old data is gone, New data replaces it.
};

export function updateQuantity(productId,newQuantity){
  let matchingItem ;

  cart.forEach((cartItem) => {
    if(cartItem.productId === productId){
      matchingItem=cartItem;
    }
  });
  if(!matchingItem){return};
  matchingItem.quantity = newQuantity;
  saveToStorage();
}

export function updateDeliveryOption(productId,deliveryOptionId){
  let matchingItem ;//undefined
    cart.forEach((cartItem) => {
       // STEP 1: Find item
      if(productId === cartItem.productId){//check id === productName
        matchingItem = cartItem; //assign
      };
    });
       if (!matchingItem) {
    return;
  }//logic is if no product id then matching item not assigned then return
  if(!validDeliveryOption(deliveryOptionId)){
    return;
  }
    matchingItem.deliveryOptionId = deliveryOptionId;
    saveToStorage();
}
