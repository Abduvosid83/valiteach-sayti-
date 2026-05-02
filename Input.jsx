import React from 'react'

function input(placeholder, className , type) {
  return (
    <div>
      <input type="text" placeholder={placeholder} className={className}/>
    </div>
  )
}

export default input