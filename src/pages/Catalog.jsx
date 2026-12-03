import { Link } from "react-router-dom";
import products from "../data/products.js";
import restaurant from "../data/restaurant.js";
import { useCart } from "../context/CartContext.jsx";
import formatCurrency from "../utils/formatCurrency.js";
import ProductCard from "../components/ProductCard.jsx";
import "./Catalog.css";
import CartItem from "../components/CartItem.jsx";
import CheckoutForm from "../components/CheckoutForm.jsx";

function Catalog() {
    const {
    cart,
    quantity,
    total,
    clearCart,
} = useCart();

    const categories = [
        ...new Set(products.map((product) => product.category)),
    ];

    return (
        <div className="catalog-page">
            <header className="catalog-header">
                <div className="catalog-header-container">
                    <Link
                        to="/"
                        className="catalog-logo"
                    >
                        <img
                            src={restaurant.logo}
                            alt={restaurant.name}
                        />
                    </Link>

                    <Link
                        to="/"
                        className="catalog-back"
                    >
                        ← VOLTAR PARA O INÍCIO
                    </Link>
                </div>
            </header>

            <main className="catalog-main">
                <section className="catalog-introduction">
                    <span>MONTE SEU PEDIDO</span>

                    <h1>CATÁLOGO DO RESTAURANTE</h1>

                    <p>
                        Escolha seus produtos e reserve o pedido para a equipe
                        confirmar assim que a loja abrir.
                    </p>
                </section>

                <nav className="catalog-categories">
                    {categories.map((category) => (
                        <a
                            href={`#${category
                                .normalize("NFD")
                                .replace(/[\u0300-\u036f]/g, "")
                                .toLowerCase()
                                .replaceAll(" ", "-")}`}
                            key={category}
                        >
                            {category}
                        </a>
                    ))}
                </nav>

                <div className="catalog-content">
                    <div className="catalog-products">
                        {categories.map((category) => {
                            const categoryId = category
                                .normalize("NFD")
                                .replace(/[\u0300-\u036f]/g, "")
                                .toLowerCase()
                                .replaceAll(" ", "-");

                            const categoryProducts = products.filter(
                                (product) =>
                                    product.category === category,
                            );

                            return (
                                <section
                                    className="catalog-section"
                                    id={categoryId}
                                    key={category}
                                >
                                    <div className="catalog-section-title">
                                        <span>
                                            {categoryProducts.length}{" "}
                                            {categoryProducts.length === 1
                                                ? "item"
                                                : "itens"}
                                        </span>

                                        <h2>{category}</h2>
                                    </div>

                                    <div className="catalog-product-list">
                                        {categoryProducts.map((product) => (
                                            <ProductCard
                                                product={product}
                                                key={product.id}
                                            />
                                        ))}
                                    </div>
                                </section>
                            );
                        })}
                    </div>

                    <aside className="catalog-cart-preview">
                        <div className="catalog-cart-heading">
                            <div>
                                <span>SEU PEDIDO</span>

                                <h2>
                                    {quantity === 0
                                        ? "Carrinho vazio"
                                        : `${quantity} ${
                                            quantity === 1
                                                ? "item adicionado"
                                                : "itens adicionados"
                                        }`}
                                </h2>
                            </div>

                            {quantity > 0 && (
                                <button
                                    type="button"
                                    className="catalog-clear-cart"
                                    onClick={clearCart}
                                >
                                    LIMPAR
                                </button>
                            )}
                        </div>

                        {quantity === 0 ? (
                            <div className="catalog-empty-cart">
                                <span>🛒</span>

                                <p>
                                    Adicione produtos ao seu pedido usando os
                                    botões do catálogo.
                                </p>
                            </div>
                        ) : (
                            <>
                                <div className="catalog-cart-items">
                                    {cart.map((item) => (
                                        <CartItem
                                            item={item}
                                            key={item.id}
                                        />
                                    ))}
                                </div>

                                <div className="catalog-cart-summary">
                                    <div>
                                        <span>Quantidade</span>
                                        <strong>{quantity}</strong>
                                    </div>

                                    <div className="catalog-cart-total">
                                        <span>Total</span>
                                        <strong>{formatCurrency(total)}</strong>
                                    </div>
                                </div>
                            </>
                        )}

                        <button
                            type="button"
                            className="catalog-checkout-button"
                            disabled={quantity === 0}
                            onClick={() => {
                                document
                                    .getElementById("checkout")
                                    ?.scrollIntoView({
                                        behavior: "smooth",
                                    });
                            }}
                        >
                            CONTINUAR
                        </button>
                    </aside>
                </div>
                <CheckoutForm />
            </main>
        </div>
    );
}

export default Catalog;