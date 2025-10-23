/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useEffect, useState } from "react";

export default function Home() {
  const [amount, setAmount] = useState<any>(0);
  const [cartItems, setCartItems] = useState<any>([]);
  const [barValue, setBarValue] = useState<string>("0%");
  const PRODUCTS = [
  { id: 1, name: "Laptop", price: 500 },
  { id: 2, name: "Smartphone", price: 300 },
  { id: 3, name: "Headphones", price: 100 },
  { id: 4, name: "Smartwatch", price: 150 },
];

const FREE_GIFT = { id: 99, name: "Wireless Mouse", price: 0 };
const THRESHOLD = 1000;

const handleAddToCart = (product: any) => {
  setCartItems((prev: any) => {
    const existingItem = prev.find((item: any) => item.id === product.id);
    if(existingItem) {
      return prev.map((item: any) => item.id === product.id ? {...item, quantity: item.quantity + 1}: item);
    }
    return [...prev, {...product, quantity: 1}];
  })
}
const handleIncrement = (product: any) => {
  setCartItems((prev: any) => {return prev.map((item: any) => item.id === product.id ? {...item, quantity: item.quantity + 1}: item);})
}
const handleDecrement = (product: any) => {
  setCartItems((prev: any) => {return prev.map((item: any) => item.id === product.id ? {...item, quantity: item.quantity - 1}: item)
  .filter((item: any) => item.quantity > 0)})
}

const totalAmount = (total: any) => {
  setBarValue(`${total/10}%`);
  setAmount(total);
}

useEffect(() => {
  const total = cartItems.reduce((sum: any, items: any) => sum +items.price * items.quantity, 0);
  totalAmount(total);
}, [cartItems])


  return (
    <div className="min-h-screen bg-[#F3F4F6] font-sans">
      <main className="p-8">
        <h1 className="text-3xl text-center font-bold">Shopping Cart</h1>
        <div className="my-5">
          <h2 className="text-2xl font-bold ml-2">Products</h2>
          <div className="flex">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="bg-white rounded m-2 p-4 flex-grow">
                <p className="font-semibold text-[16px] py-1">{product.name}</p>
                <p className="text-[14px] py-1">₹{product.price}</p>
                <button className="bg-[#2B7FFF] text-cente w-full text-white p-1 rounded my-2" onClick={()=> handleAddToCart(product)}>Add to Cart</button>
              </div>
            ))}
          </div>
        </div>
        <div className="my-5">
          <h2 className="text-2xl font-bold ml-2">Cart Summary</h2>
          <div className="bg-white rounded m-2 p-4">
            <div className="flex justify-between">
              <p className="font-semibold">Subtotal:</p>
              <p className="font-bold">₹{amount}</p>
            </div>
            <hr className="my-3 border-t-2"/>
            {amount < 1000 ? <div className="bg-[#F0F6FF] rounded p-4">
              <p className="text-sm font-[500] mb-2">Add ₹1000 more to get a FREE Wireless Mouse!</p>
              <div className="w-full bg-gray-200 rounded-full h-3 dark:bg-gray-700">
                <div className="bg-blue-600 h-3 rounded-full" style={{"width": barValue}}></div>
              </div>
            </div> : <p className="font-semibold">Yot got a free Wireless Mouse!</p>}
          </div>
        </div>
        <div className="my-5">
          <h2 className="text-2xl font-bold ml-2">Cart Items</h2>
          {cartItems && cartItems.length > 0 ? cartItems.map((cartItem: any)=> (
            <div key={cartItem.id} className="bg-white rounded m-2 p-4">
              <div className="flex justify-between">
                <div>
                  <p className="font-semibold text-[16px] py-1">{cartItem.name}</p>
                  <p className="text-[14px] text-grey-900">₹{cartItem.price} x {cartItem.quantity} = ₹{cartItem.price * cartItem.quantity}</p>
                </div>
                <div className="flex items-center w-20">
                  <button className="bg-[#FB2B37] rounded flex-grow text-white" onClick={() => handleDecrement(cartItem)}> - </button>
                  <p className="flex-grow text-center">{cartItem.quantity}</p>
                  <button className="bg-[#02C951] rounded flex-grow text-white" onClick={() => handleIncrement(cartItem)}> + </button>
                </div>
              </div>
            </div>))
            : (
            <div className="bg-white rounded p-9 m-2">
              <p className="text-center text-lg text-[#A6AAB4]">Your cart is empty</p>
              <p className="text-center text-[#A6AAB4]">Add some products to see them here</p>
            </div>
          )}
          {cartItems && cartItems.length > 0 && amount >= 1000 &&
          <div key={FREE_GIFT.id} className="bg-white rounded m-2 p-4">
              <div className="flex justify-between">
                <div>
                  <p className="font-semibold text-[16px] py-1">{FREE_GIFT.name}</p>
                  <p className="text-[14px] text-grey-900">₹{FREE_GIFT.price} x 1 = ₹{FREE_GIFT.price * 1}</p>
                </div>
                <div className="flex items-center w-20">
                  <p className="rounded-full text-green-800 bg-[#DCFCE7] text-[12px] font-bold p-2">FREE GIFT</p>
                </div>
              </div>
            </div>
          }
        </div>
      </main>
    </div>
  );
}
