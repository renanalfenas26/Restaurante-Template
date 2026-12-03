import { useCart } from "../context/CartContext.jsx";
import formatCurrency from "../utils/formatCurrency.js";
import "./ProductCard.css";

function ProductCard({ product }) {
    const { cart, addProduct, removeProduct } = useCart();

    const productInCart = cart.find(
        (cartItem) => cartItem.id === product.id,
    );

    const quantity = productInCart?.quantity || 0;

    return (
        <article className="product-card">
            <div className="product-card-image">
                <img
                    src={product.image}
                    alt={product.name}
                />
            </div>

            <div className="product-card-content">
                <span className="product-card-category">
                    {product.category}
                </span>

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <div className="product-card-footer">
                    <strong>{formatCurrency(product.price)}</strong>

                    {quantity === 0 ? (
                        <button
                            type="button"
                            className="product-add-button"
                            onClick={() => addProduct(product)}
                        >
                            ADICIONAR
                        </button>
                    ) : (
                        <div className="product-quantity">
                            <button
                                type="button"
                                aria-label={`Remover uma unidade de ${product.name}`}
                                onClick={() => removeProduct(product.id)}
                            >
                                −
                            </button>

                            <span>{quantity}</span>

                            <button
                                type="button"
                                aria-label={`Adicionar uma unidade de ${product.name}`}
                                onClick={() => addProduct(product)}
                            >
                                +
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </article>
    );
}

export default ProductCard;