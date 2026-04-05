let productsHTML =``;
products.forEach((product)=>{
 productsHTML += `<div class="js-product-container product-container" data-product-id="54e0eccd-8f36-462b-b68a-8182611d9add" data-testid="product-container-54e0eccd-8f36-462b-b68a-8182611d9add">
          <div class="product-image-container">
            <img class="js-product-image product-image" src="${product.image}" data-testid="product-image">
          </div>

          <div class="product-name limit-to-2-lines">
           ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars" src="images/ratings/rating-${Math.round(product.rating.stars * 10)}.png">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            $${(product.priceCents/100).toFixed(2)} 
          </div>

          <div class="product-quantity-container">
            <select class="js-quantity-selector-${product.id}" data-testid="quantity-selector">
              <option selected="" value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          

          <div class="product-spacer"></div>

            <div class="js-added-to-cart-message added-to-cart-message" data-testid="added-to-cart-message">
            <img src="images/icons/checkmark.png">            Added
            </div>

          <button class="js-add-to-cart-button
          js-add-to-cart
            add-to-cart-button button-primary" data-testid="add-to-cart-button" data-product-id="${product.id}">
            Add to Cart
          </button>
        </div>`;

});
    //<select class="js-quantity-selector-${product.id}" here all product have own select so we add id to it to know which item is selected
    
 document.querySelector('.js-product-grid').innerHTML = productsHTML;//take products and put it in whole dive large container css will fix layout to equal sub-container .

 document.querySelectorAll('.js-add-to-cart').forEach((button) => {
  button.addEventListener('click',() => {
    const productId = button.dataset.productId;

    let matchingItem ;//undefined
    cart.forEach((item) => {
       // STEP 1: Find item
      if(productId === item.productId){//check id === productName
        matchingItem = item; //assign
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
      productId:productId,
      quantity:quantity
    });
  }
  let cartQuantity = 0;
  cart.forEach((item) => {//cart is an array of objects we loop through it and access the quantity with in cart. 
    cartQuantity += item.quantity;
  })// add cartQuantity+quantity, increase the quantity and show this to html page.
  document.querySelector('.js-cart-quantity').innerHTML=cartQuantity;
  console.log(cartQuantity);
console.log(cart);
  });
 });

 
