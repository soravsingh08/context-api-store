import React, { useContext } from 'react'
import { ProductDataContext } from '../context/ProductContext'
import { useParams } from 'react-router-dom'

const ProductDetails = () => {

  const productData = useContext(ProductDataContext)
  const { productId } = useParams()

  if (!productData || productData.length === 0) {
    return <h2>Loading product...</h2>
  }

  const selectedProduct = productData.find(
    elem => String(elem.id) === String(productId)
  )

  if (!selectedProduct) {
    return <h2>Product not found</h2>
  }

  return (
    <div className='product-details' >
      <h1>ProductDetails</h1>
      <img src={selectedProduct.image} alt={selectedProduct.title} />
      <h2>{selectedProduct.title}</h2>
      <h5>{selectedProduct.price}</h5>
    </div>
  )
}

export default ProductDetails
