// импорты
import React from 'react'

// компонент баттона
const Button = ({children, onClick}) => {
  return (
      <button onClick={onClick}>{children}</button>
  )
}

export default Button