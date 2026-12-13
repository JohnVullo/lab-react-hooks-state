import React, { useState } from 'react'
import ProductList from './components/ProductList'
import DarkModeToggle from './components/DarkModeToggle'
import Cart from './components/Cart'

//Imports styles from DarkMode module css class
import styles from './styles/DarkMode.module.css'

const App = () => {
  //Sets useState by creating darkmode variable setting it to false and setDarkMode function
  const [darkmode, setDarkMode] = useState(false)

  //Sets useState by creating cart variable, setting it to empty array and creating setCart function
  const [cart, setCart] = useState([])

  //Sets useState by creating filter variable, setting it to 'all' and creating setFilter function
  const [filter, setFilter] = useState('all')

//Function that handles darkmode switch by sending setDarkMode useState to not previous state
function handleToggleDarkMode(){
   setDarkMode((prev) => !prev)
}

//Function that adds items to cart by adding product to array and combining the previous array by spread syntax
function handleAddToCart(product) {
  setCart((prevCart) => [...prevCart, product])
}

  return (
    //If darkmode is true, set className to .dark css file else, set to .light css class using js variable {}
    <div className={darkmode ? styles.dark : styles.light}>

      <h1>🛒 Shopping App</h1>
      <p>
        Welcome! Your task is to implement filtering, cart management, and dark
        mode.
      </p>

      {/* Sends 'darkmode' variable and points to handleToggleDarkMode function to DarkModeToggle component */}
      <DarkModeToggle darkmode={darkmode} onToggle={handleToggleDarkMode}/>

      {/* sets value to useState filter variable.  When changed, sends setFilter target value of the event */}
      <label>Filter by Category: </label>
      <select 
        value={filter}
        onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="Fruits">Fruits</option>
        <option value="Dairy">Dairy</option>
      </select>

      {/* ProductList component that sends useState filter as prop and handleAddToCart function */}
      <ProductList filter={filter} addToCart={handleAddToCart} />

      {/* Cart component that sends useState cart as prop */}
      <Cart cart={cart} />

    </div>
  )
}

export default App
