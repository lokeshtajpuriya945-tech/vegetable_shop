import { createContext, useState } from "react";

export const CartContext = createContext();

const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const addToCart = (product) => {
        const exits = cart.find(item => item.id === product.id);

        if (exits) {
            setCart(
                cart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }

                        : item
                )
            )
        } else {
            setCart(
                [...cart, { ...product, quantity: 1 }]
            )
        }
        console.log(cart)
        alert("itme added successfully")

    }

    const removeItem = (id) => {
        setCart(cart.filter(item => item.id != id));
    }

    const increaseQty = (id) => {
        setCart(
            cart.map(item =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        )
    }

    const decreaseQty = (id) => {
        setCart(
            cart.map(item =>
                item.id === id
                    ? { ...item, quantity: item.quantity - 1 }
                    : item


            ).filter(item => item.id < 0)
        )
    }

    return (
        <CartContext.Provider
            value={{ cart, addToCart,removeItem, increaseQty, decreaseQty }}
        >
            {children}

        </CartContext.Provider>
    )

}

export default CartProvider