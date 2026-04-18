import { cart, removeFromCart, updateQuantity, updateDeliveryOption } from '../../data/cart.js';
import {getProduct} from '../../data/products.js';
import { formatCurrency } from '../utils/money.js';
import {deliveryOptions, getDeliveryOption, calculateDeliveryDate} from '../../data/deliveryOptions.js';

import {renderPaymentSummary} from './paymentSummary.js';

import { renderCheckoutHeader } from './checkoutHeader.js';

export function renderOrderSummery(){


let cartSummaryHTML='';


cart.forEach((cartItem) => {
const {productId} = cartItem;//loop through get object having id extract that
const matchingProduct =  getProduct(productId);



const deliveryOptionId = cartItem.deliveryOptionId;

const deliveryOption = getDeliveryOption(deliveryOptionId);

 const dateString = calculateDeliveryDate(deliveryOption);//get date

cartSummaryHTML +=`<div class="js-cart-item-container cart-item-container js-cart-item-container-${matchingProduct.id}">
            <div class="delivery-date">
              Delivery date: ${dateString}
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${matchingProduct.image}">

              <div class="cart-item-details">
                <div class="product-name js-product-name-${matchingProduct.id}">
                  ${matchingProduct.name}
                </div>
                <div class="product-price js-product-price-${matchingProduct.id}">
                  $${(formatCurrency(matchingProduct.priceCents))}
                </div>
                <div class="product-quantity js-product-quantity-${matchingProduct.id}">
                  <span>
                    Quantity: <span class="quantity-label js-quantity-label-${productId} js-quantity-label">${cartItem.quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary js-update-quantity-link" data-product-id="${matchingProduct.id}">
                    Update
                  </span>
                  <input class ="quantity-input-box js-quantity-input-${productId} js-quantity-input" data-product-id="${matchingProduct.id}"><span class="save-quantity-link link-primary js-save-quantity-link" data-product-id="${matchingProduct.id}">Save</span>
                  <span class="js-delete-link-${matchingProduct.id} delete-quantity-link link-primary js-delete-link" data-product-id="${matchingProduct.id}">
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                ${deliveryOptionsHTML(matchingProduct,cartItem)}
              </div>
            </div>
          </div>`;
});

document.querySelector('.js-order-summary').innerHTML=cartSummaryHTML;

function deliveryOptionsHTML(matchingProduct,cartItem){

let html ='';

deliveryOptions.forEach((deliveryOption) => {

  let dateString = calculateDeliveryDate(deliveryOption);//date

const priceString = deliveryOption.priceCents === 0 ? 'FREE':`$${formatCurrency(deliveryOption.priceCents)}`

const isChecked = deliveryOption.id === cartItem.deliveryOptionId; //stores boolean value 
html += `<div class="js-delivery-option-${matchingProduct.id}-${deliveryOption.id} js-delivery-option" data-product-id="${matchingProduct.id}" data-delivery-option-id="${deliveryOption.id}">
      <input type="radio" ${isChecked ? 'checked' :''}
        class="delivery-option-input js-delivery-option-input-${matchingProduct.id}-${deliveryOption.id}"
        name="delivery-option-${matchingProduct.id}">
      <div>
        <div class="delivery-option-date">
          ${dateString}
        </div>
        <div class="delivery-option-price">
          ${priceString}- Shipping
        </div>
      </div>
    </div>`;
});
return html;
};



document.querySelectorAll('.js-delete-link').forEach((link) => {
  link.addEventListener('click',() => {
    const {productId} = link.dataset;
    removeFromCart(productId);
    renderOrderSummery();
    renderPaymentSummary();
  //  const container = document.querySelector(`.js-cart-item-container-${productId}`);
  //   container.remove();//remove that div 

  });
  
});

renderCheckoutHeader();
updateCartQuantity();

function updateCartQuantity(){

document.querySelectorAll('.js-update-quantity-link').forEach((link) => {
  link.addEventListener('click',()=> {
  const {productId} = link.dataset;
  // link.innerHTML=``
  const container = document.querySelector(
        `.js-cart-item-container-${productId}`//means one product in unique id holding a class includes id , take control over that div, inside that add the class down there.
     );
      container.classList.add('is-editing-quantity');//parent + child class combo style
  });
});

document.querySelectorAll('.js-save-quantity-link').forEach((link) => {
  link.addEventListener('click',() => {
    const {productId} = link.dataset;

    // Here's an example of a feature we can add: validation.
      // Note: we need to move the quantity-related code up
      // because if the new quantity is not valid, we should
      // return early and NOT run the rest of the code. This
      // technique is called an "early return".

        const inputElem = document.querySelector(`.js-quantity-input-${productId}`);

    const newQuantity = Number(inputElem.value);

     const container = document.querySelector(`.js-cart-item-container-${productId}`);
    container.classList.remove('is-editing-quantity');
    //force to user use update again

    if ((newQuantity < 0 || newQuantity >= 1000)||!newQuantity) {
        alert('Quantity must be at least 0 and less than 1000');
        return;
      }
    updateQuantity(productId,newQuantity);

    renderPaymentSummary();
    renderOrderSummery();

    const quantityLabelElem = document.querySelector(`.js-quantity-label-${productId}`);
    quantityLabelElem.innerHTML=newQuantity;
  });
});

//below code is keydown logic code
document.querySelectorAll('.js-quantity-input').forEach((input) => {

  input.addEventListener('keydown', (event) => {

    if (event.key === 'Enter') {

      // 1. Get productId directly from input
      const productId = input.dataset.productId;

      // 2. Get user input value
      const newQuantity = Number(input.value);

      // 3. Validation
      if (isNaN(newQuantity) || newQuantity < 1 || newQuantity > 1000) {
        alert('Enter valid quantity (1 - 1000)');
        return;
      }

      // 4. Update cart data
      updateQuantity(productId, newQuantity);

      renderPaymentSummary();
      renderOrderSummery();

      // 5. Find this product container
      const container = input.closest('.js-cart-item-container');

      // 6. Update quantity text in UI
      const quantityLabel = container.querySelector('.js-quantity-label');
      quantityLabel.innerHTML = newQuantity;

      // 7. Exit editing mode (hide input, show normal UI)
      container.classList.remove('is-editing-quantity');
      
    }

  });

});

document.querySelectorAll('.js-delivery-option').forEach((element) => {
element.addEventListener('click',() => {
const {productId,deliveryOptionId} = element.dataset;
updateDeliveryOption(productId,deliveryOptionId);
renderOrderSummery();
renderPaymentSummary();
});
});

};
}

