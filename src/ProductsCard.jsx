import React from 'react'


const ProductsCard = ({product,del}) => {
    return (
        <div className='p-4 w-auto border-1 flex flex-col gap-2 rounded'>
            <div className='w-50'>
                <img src={product.image} alt="" />
            </div>
            <div>
                <h1 className='font-semibold'>{product.name}</h1>
                <p>{product.category}</p>
                <p>{product.price}</p>
            </div>
            <button className='bg-red-600 h-10' onClick={()=> del(product.id) }>
                Delete
            </button>
        </div>
    )
}

export default ProductsCard