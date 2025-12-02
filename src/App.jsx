import React from 'react'
import ProductCard from '../component/ProductCard'
import ProductList from '../Product/ProductList'

const App = () => {
  return (
    <div className='bg-blue-400 '>
      <div className=' items-center flex flex-row flex-wrap '>
        <div className=''>
      {ProductList.map((item,idex) =>(
        <ProductCard
        key={idex}
        name={item.name}
        price={item.price}
        
        />
      )

      )}
      </div>
      </div>
    </div>
  )
}

export default App