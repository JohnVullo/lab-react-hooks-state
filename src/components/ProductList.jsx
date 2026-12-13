import React from 'react'
import ProductCard from './ProductCard'

// Sample product data (for display purposes only)
export const sampleProducts = [
  { id: 1, name: 'Apple', price: '$1.00', category: 'Fruits', inStock: true },
  { id: 2, name: 'Milk', price: '$2.50', category: 'Dairy', inStock: false }
]

//Function that takes filter variable and addToCart function.
//If filter equals all, ProductList has all items.  Else, filter product by category
const ProductList = ({filter = 'all', addToCart}) => {
  const filteredListProducts = filter === 'all'
    ? sampleProducts
    : sampleProducts.filter((product) => product.category === filter)

  return (
    <div>
      <h2>Available Products</h2>

      {/* If filtered product list is empty, mention no products,
          else, map each index in filteredListProducts to products and send 
          key and product to ProductCard component as well as addToCart function*/}
      {filteredListProducts.length === 0
        ? (<p>No products available</p>)
        : (filteredListProducts.map((product) => (
        <ProductCard 
          key={product.id} 
          product={product} 
          addToCart={addToCart} />
        ))
      )}
    </div>
  )
}

export default ProductList
