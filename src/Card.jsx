import React, { useState } from 'react'
import ProductsCard from './ProductsCard';

const Card = () => {


    let [Productsdata,setproductdata] = useState([
        {
            id: 1,
            name: "iPhone 15",
            brand: "Apple",
            category: "Electronics",
            price: 69999,
            color: "Black",
            image: "https://imgs.search.brave.com/nULDtsxI2vlJU8AlqpLcIXS4gfcw9li3c8M9TQo7tq4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zM2Jn/LmNhc2hpZnkuaW4v/Z3Byby91cGxvYWRz/LzIwMjEvMTIvMTMx/NjQ1MDgvYXBwbGUt/aXBob25lLTE1LWZy/b250LWFuZC1iYWNr/LTIud2VicA"
        },
        {
            id: 2,
            name: "Galaxy S24",
            brand: "Samsung",
            category: "Electronics",
            price: 59999,
            color: "Blue",
            image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500"
        },
        {
            id: 3,
            name: "Air Max",
            brand: "Nike",
            category: "Footwear",
            price: 8999,
            color: "White",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
        },
        {
            id: 4,
            name: "MacBook Air M3",
            brand: "Apple",
            category: "Laptop",
            price: 114999,
            color: "Silver",
            image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500"
        },
        {
            id: 5,
            name: "Sony WH-1000XM5",
            brand: "Sony",
            category: "Headphones",
            price: 24999,
            color: "Black",
            image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500"
        },
        {
            id: 6,
            name: "Ultraboost",
            brand: "Adidas",
            category: "Footwear",
            price: 10999,
            color: "Grey",
            image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500"
        },
        {
            id: 7,
            name: "EOS R50",
            brand: "Canon",
            category: "Camera",
            price: 67999,
            color: "Black",
            image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
        },
        {
            id: 8,
            name: "Analog Watch",
            brand: "Titan",
            category: "Accessories",
            price: 3499,
            color: "Brown",
            image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500"
        },
        {
            id: 9,
            name: "Pavilion Laptop",
            brand: "HP",
            category: "Laptop",
            price: 62999,
            color: "Silver",
            image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
        },
        {
            id: 10,
            name: "Sports T-Shirt",
            brand: "Puma",
            category: "Clothing",
            price: 1299,
            color: "Blue",
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        }])

    const deleteProduct= (id) => {
        let products = Productsdata.filter((elem)=> elem.id !== id);
        setproductdata(products);
    }


    return (
        <div className='flex flex-wrap gap-5 mt-5 ml-5'>
            {
                Productsdata.map((elem) => {
                return <ProductsCard key={elem.id} product={elem} del={deleteProduct}/> 
                })
            } 
        </div>
        
    )
}

export default Card