import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
    const [cart, setCart] = useState([]);

    function addProduct(product) {
        setCart((oldCart) => {
            const existingProduct = oldCart.find(
                (item) => item.id === product.id,
            );

            if (existingProduct) {
                return oldCart.map((item) =>
                    item.id === product.id
                        ? {
                              ...item,
                              quantity: item.quantity + 1,
                          }
                        : item,
                );
            }

            return [
                ...oldCart,
                {
                    ...product,
                    quantity: 1,
                },
            ];
        });
    }

    function removeProduct(id) {
        setCart((oldCart) =>
            oldCart
                .map((item) =>
                    item.id === id
                        ? {
                              ...item,
                              quantity: item.quantity - 1,
                          }
                        : item,
                )
                .filter((item) => item.quantity > 0),
        );
    }

    function deleteProduct(id) {
        setCart((oldCart) =>
            oldCart.filter((item) => item.id !== id),
        );
    }

    function clearCart() {
        setCart([]);
    }

    const total = cart.reduce(
        (accumulator, item) =>
            accumulator + item.price * item.quantity,
        0,
    );

    const quantity = cart.reduce(
        (accumulator, item) =>
            accumulator + item.quantity,
        0,
    );

    return (
        <CartContext.Provider
            value={{
                cart,
                addProduct,
                removeProduct,
                deleteProduct,
                clearCart,
                total,
                quantity,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error(
            "useCart precisa ser utilizado dentro de CartProvider.",
        );
    }

    return context;
}