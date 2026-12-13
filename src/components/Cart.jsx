import React from 'react'

//Takes in cart array and displays it in unordered list
const Cart = ({ cart }) => {
  return (
    <div>
      <h2>Shopping Cart</h2>
      <ul>
        {/* maps every item in cart array to item, and displays item name inside <li> element */}
        {cart.map((item, index) => (
          <li key={index}>{item.name} is in your cart</li>
        ))}
      </ul>
    </div>
  )
}

export default Cart
