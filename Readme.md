***********************Answers of reflection Questions--*****************
How did you dynamically create and append new elements to the DOM?
*
I dynamically created cart items using JavaScript’s DOM manipulation methods. When a user clicks the Add Product button, I:

Read the product name and price from input fields

Created a new <li> element using document.createElement('li')

Assigned it a CSS class and stored product data using data-* attributes

Injected child elements (product name, price, quantity input, and remove button) using innerHTML

Appended the newly created element to the cart using appendChild()
*************************************************************************************

What steps did you take to ensure accurate updates to the total price?
*
To ensure accuracy in total price calculation, ----

Maintained a global totalPrice variable to track the cart total

Updated the total whenever:

A product was added

A product was removed

The quantity of a product changed

Used data-price and data-quantity attributes to store item-level data

Recalculated only the difference in price when quantities changed instead of recalculating the entire cart

Displayed the updated total using toFixed(2) to ensure proper currency formatting

This minimized errors and improved performance.
*************************************************************************************************************************************
How did you handle invalid input for product name or price?
*
I implemented input validation before adding a product to the cart:

Checked if the product name was empty or contained only whitespace

Used parseFloat() and isNaN() to validate the price

Ensured the price was greater than zero

Displayed an alert message if validation failed and prevented the product from being added

***************************************************************************************************************
What challenges did you face when implementing the remove functionality?
One key challenge was ensuring that removing an item correctly updated the total price, especially when products had quantities greater than one.

To address this:

I used event delegation to handle remove actions efficiently

Identified the correct cart item using closest('li')

Retrieved the product price and quantity from data-* attributes

Subtracted the correct total value (price × quantity) before removing the element from the DOM.
*******************************************************************************************************************************************************
