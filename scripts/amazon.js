import {cart} from '../data/cart-class.js';
import {products, loadProductsFetch} from '../data/products.js';
import {formatCurrency} from './utils/money.js';
loadProductsFetch().then(() => {
  renderProductsGrid();
});

function renderProductsGrid(){
  let productsHTML =``;

  const url = new URL(window.location.href);
  const search = url.searchParams.get('search');

  let filteredProducts = products;

   // If a search exists in the URL parameters,
  // filter the products that match the search.

  if (search){
    filteredProducts = filteredProducts.filter((product) => {

      let matchingKeyword = false;

      product.keywords.forEach((keyword) => {
          //it loops through keywords of product and checks search equal to keywords if it false then check search equals to name of product but this time it in lowercase.
        if(keyword.toLowerCase() === search.toLowerCase()){
          matchingKeyword = true;
        }
      });
      return matchingKeyword || product.name.toLowerCase().includes(search.toLocaleLowerCase());
    })
  }


  filteredProducts.forEach((product)=>{
  productsHTML += `<div class="js-product-container product-container" data-product-id="${product.id}" data-testid="product-container-${product.id}">
            <div class="product-image-container">
              <img class="js-product-image product-image" src="${product.image}" data-testid="product-image">
            </div>

            <div class="product-name limit-to-2-lines">
            ${product.name}
            </div>

            <div class="product-rating-container">
              <img class="product-rating-stars" src=${product.getStarUrl()}>
              <div class="product-rating-count link-primary">
                ${product.rating.count}
              </div>
            </div>

            <div class="product-price">
              ${product.getPrice()} 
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

            ${product.extraInfoHTML()}

            <div class="product-spacer"></div>

              <div class="js-added-to-cart-message
              js-added-to-cart-${product.id} added-to-cart-message" data-testid="added-to-cart-message">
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


  /*
  This solution uses a feature of JavaScript called a
      closure. Each time we run the loop, it will create
      a new variable called addedMessageTimeoutId and do
      button.addEventListener().
      
      Then, because of closure, the function we give to
      button.addEventListener() will get a unique copy
      of the addedMessageTimeoutId variable and it will
      keep this copy of the variable forever.
      (Reminder: closure = if a function has access to a
      value/variable, it will always have access to that
      value/variable).
      
      This allows us to create many unique copies of the
      addedMessageTimeoutId variable (one for every time
      we run the loop) so it lets us keep track of many
      timeoutIds (one for each product). --->>>

  const addedMessageTimeouts;


      // Check if a previous timeoutId exists. If it does,
        // we will stop it.
        if (addedMessageTimeoutId) {
          clearTimeout(addedMessageTimeoutId);
        }

        const timeoutId = setTimeout(() => {
          addedMessage.classList.remove('added-to-cart-visible');
        }, 2000);

        // Save the timeoutId so we can stop it later.
        addedMessageTimeoutId = timeoutId;
        <<<----
  --->>> object use to save timer for different products
  We're going to use an object to save the timeout ids.
  The reason we use an object is because each product
  will have its own timeoutId. So an object lets us
  save multiple timeout ids for different products.
  For example:
  {
    'product-id1': 2,
    'product-id2': 5,
    ...
  }
  (2 and 5 are ids that are returned when we call setTimeout).
  */

  /*
  function updateCartQuantity(productId){
      let cartQuantity = calculateCartQuantity(); 
      //show this to html page.
    document.querySelector('.js-cart-quantity').innerHTML=cartQuantity;

  
    const addToCartMessage = document.querySelector(`.js-added-to-cart-${productId}`);

    addToCartMessage.classList.add('add-message-icon-visible');


  // Check if there's a previous timeout for this
        // product. If there is, we should stop it.
        const previousTimeoutId = addedMessageTimeouts[productId];//product id we will get from dataset,timeoutPrevious = object['id2342']; it gives the timerId by object that searches for that id and the value inside,if id key is present then assign the value or gives NULL
        if (previousTimeoutId) {
          clearTimeout(previousTimeoutId);
        }
  //for same product if(Null) so new timer given but for one product twice clicked , old timer removed new starts.
        const timeoutId = setTimeout(() => {
          addToCartMessage.classList.remove('add-message-icon-visible');
        }, 2000);

        // Save the timeoutId for this product
        // so we can stop it later if we need to.
        addedMessageTimeouts[productId] = timeoutId;//add value to object
  }
  */

  const addedMessageTimeouts = {};
  updateCartQuantity();

  function updateCartQuantity(productId){
    let cartQuantity = cart.calculateCartQuantity(); 
    document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;

    // 🚨 Only run this if productId is provided
    if (productId) {
      const addToCartMessage = document.querySelector(`.js-added-to-cart-${productId}`);

      addToCartMessage.classList.add('add-message-icon-visible');

      const previousTimeoutId = addedMessageTimeouts[productId];
      if (previousTimeoutId) {
        clearTimeout(previousTimeoutId);
      }

      const timeoutId = setTimeout(() => {
        addToCartMessage.classList.remove('add-message-icon-visible');
      }, 2000);

      addedMessageTimeouts[productId] = timeoutId;
    }
  }

  document.querySelectorAll('.js-add-to-cart').forEach((button) => {
    button.addEventListener('click',() => {
      const {productId} = button.dataset;
      const quantitySelector = document.querySelector(`.js-quantity-selector-${productId}`);
      const quantity = Number(quantitySelector.value);
      cart.addToCart(productId,quantity);
      updateCartQuantity(productId);
    });
  });

  document.querySelector('.js-search-button')
    .addEventListener('click', () => {
      const search = document.querySelector('.js-search-bar').value;
      window.location.href = `amazon.html?search=${search}`;
    });


    document.querySelector('.js-search-bar')
    .addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
      const search = document.querySelector('.js-search-bar').value;
      window.location.href = `amazon.html?search=${search}`;
    }
  });

    
}
 
