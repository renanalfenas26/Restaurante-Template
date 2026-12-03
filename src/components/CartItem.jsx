import { useCart } from "../context/CartContext.jsx";
import formatCurrency from "../utils/formatCurrency.js";
import "./CartItem.css";

function CartItem({ item }) {
    const {
        addProduct,
        removeProduct,
        deleteProduct,
    } = useCart();

    const subtotal = item.price * item.quantity;

    return (
        <article className="cart-item">
            <img
                src={item.image}
                alt={item.name}
                className="cart-item-image"
            />

            <div className="cart-item-content">
                <div className="cart-item-heading">
                    <div>
                        <h3>{item.name}</h3>

                        <span>
                            {formatCurrency(item.price)} cada
                        </span>
                    </div>

                    <button
                        type="button"
                        className="cart-item-delete"
                        aria-label={`Remover ${item.name} do carrinho`}
                        onClick={() => deleteProduct(item.id)}
                    >
                        ×
                    </button>
                </div>

                <div className="cart-item-footer">
                    <div className="cart-item-quantity">
                        <button
                            type="button"
                            aria-label={`Diminuir quantidade de ${item.name}`}
                            onClick={() => removeProduct(item.id)}
                        >
                            −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                            type="button"
                            aria-label={`Aumentar quantidade de ${item.name}`}
                            onClick={() => addProduct(item)}
                        >
                            +
                        </button>
                    </div>

                    <strong>{formatCurrency(subtotal)}</strong>
                </div>
            </div>
        </article>
    );
}

export default CartItem;