export let cart= JSON.parse(localStorage.getItem('cart'))||[
  {
    productId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
    quantity:1
  },{
    productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
    quantity:2
  }
];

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
      quantity
    });
  }
  saveToStorage();
}


function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}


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

