export let cart= JSON.parse(localStorage.getItem('cart'))||[{
  productId:'ram-001',
  quantity:2,
  deliveryOptionId:'1'
},{
  productId:'ssd-001',
  quantity:1,
  deliveryOptionId:'2'
}];



export function addToCart(productId){
    let matchingItem ;//undefined
    cart.forEach((cartItem) => {
       // STEP 1: Find item
      if(productId === cartItem.productId){//check id === productName
        matchingItem = cartItem; //assign
      };
    });
    //if you add that push in foreach
    //When cart = [] (empty):
    //loop doesn't execute
    //  your push() never runs
    //  cart stays empty
    //  console shows nothing
    const quantitySelector = document.querySelector(`.js-quantity-selector-${productId}`);
    const quantity = Number(quantitySelector.value);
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

    matchingItem.deliveryOptionId = deliveryOptionId;
    saveToStorage();
}
