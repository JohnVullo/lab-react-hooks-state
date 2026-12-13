import React from 'react'

//Imports styles CSS from ProductCard module
import styles from '../styles/ProductCard.module.css'

const ProductCard = ({ product, addToCart }) => {
  return (
    <div
      className={`${styles.card} ${!product.inStock ? styles.outOfStock : ''}`}>
      <h3>{product.name}</h3>
      <p>Price: {product.price}</p>
      <p>Status: {product.inStock ? 'In Stock' : 'Out of Stock'}</p>

      {/* Creates button and on button click, sends product index to addCart function in App under handleAddToCart */}
      <button data-testid={'product-' + product.id} onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  )
}

export default ProductCard
