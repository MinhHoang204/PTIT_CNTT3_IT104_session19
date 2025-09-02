import React, { useMemo } from 'react'

export default function Bai1() {
    const cartItems = [
        {
            id: 1,
            name: "Sản phẩm A",
            price: 5000,
            quantity: 2
        },
        {
            id: 2,
            name: "Sản phẩm B",
            price: 8000,
            quantity: 3
        }
    ]
    const totalOrder = useMemo(()=>{
        return cartItems.reduce((acc, currentValue)=>{
            return acc + currentValue.price * currentValue.quantity
        }, 0)
    },[cartItems])
  return (
    <div>
        <h2>Danh sách sản phẩm trong giỏ hàng</h2>
        <ul>
            {cartItems.map((item,index)=>{
                return <li key={index}>
                    Tên sản phẩm: {item.name} _
                    số lượng sản phẩm: {item.quantity}_
                    giá: {item.price} _
                </li>
            })}
        </ul>
        <p>Giá trị đơn hàng là: {totalOrder}</p>
    </div>
  )
}
