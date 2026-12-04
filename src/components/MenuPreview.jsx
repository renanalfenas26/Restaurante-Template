import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import products from "../data/products.js";
import restaurant from "../data/restaurant.js";
import "./MenuPreview.css";

function MenuPreview() {
    const featuredProducts = products
        .filter((product) => product.category === "Hambúrgueres")
        .slice(0, 3);

        const { orderUrl } = restaurant;

    return (
        <section className="menu" id="menu">
            <div className="container">
                <span>CLÁSSICOS DA APOLLOS</span>

                <h2>
                    O SABOR QUE FEZ A
                    <br />
                    APOLLOS CRESCER.
                </h2>

                <p>
                    Conheça alguns dos nossos hambúrgueres e escolha como deseja
                    continuar seu pedido.
                </p>

                <div className="cards">
                    {featuredProducts.map((product, index) => (
                        <motion.article
                            className="card"
                            key={product.id}
                            initial={{ opacity: 0, y: 80 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.2,
                            }}
                        >
                            <img
                                src={product.image}
                                alt={product.name}
                            />

                            <h3>{product.name}</h3>

                            <p>{product.description}</p>

                            <strong>
                                {product.price.toLocaleString("pt-BR", {
                                    style: "currency",
                                    currency: "BRL",
                                })}
                            </strong>
                        </motion.article>
                    ))}
                </div>

                <div className="menu-actions">
                    <a
                        href={orderUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="menu-action menu-action-primary"
                    >
                        PEDIR AGORA
                    </a>

                    <Link
                        to="/catalogo"
                        className="menu-action menu-action-secondary"
                    >
                        AGENDAR PEDIDO
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default MenuPreview;