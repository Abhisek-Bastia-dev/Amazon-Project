export const cart=[];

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
}