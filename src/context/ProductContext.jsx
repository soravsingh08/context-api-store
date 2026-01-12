import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import { createContext } from 'react';
import { getData } from '../api/productApi';

export const ProductDataContext = createContext()

const ProductContext = (props) => {
      const [productData, setProductData] = useState([]);

//GETTING DATA FROM API.JS

const setData = async()=>{
  setProductData(await getData())
}

  useEffect(function () {
    setData();
  }, []);

  return (
    <div>
    <ProductDataContext.Provider  value={productData}>
        {props.children}
    </ProductDataContext.Provider>
        </div>
  )
}

export default ProductContext