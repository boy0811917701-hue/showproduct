import React from 'react'

const ProductCard = ( {name,price} ) => {
  return (
    <div>
      <div className="border-2 cursor-pointer text-black hover:text-blue-500 cursor-pointer ">
      <div className="">
        <p>{name}</p>
        <p>{price}</p>
        </div>
        </div>
    </div>
  )
}

export default ProductCard;