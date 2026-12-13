import React from 'react'

//Component that takes props of boolean darkmode variable and onToggle function
const DarkModeToggle = ({darkmode, onToggle}) => {

  //On button click, onToggle function is clicked.  Text is changed via darkmode boolean.
  //If darkmode boolean variable is false, display 'light', else display 'dark'
  return (
    <button type="button" onClick={onToggle}>Toggle {darkmode ? 'Light' : 'Dark'} Mode</button>
  )
}

export default DarkModeToggle
