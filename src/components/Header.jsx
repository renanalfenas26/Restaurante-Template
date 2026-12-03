import { Link } from "react-router-dom";

import restaurant from "../data/restaurant.js";
import isRestaurantOpen from "../utils/isOpen.js";

import "./Header.css";

function Header() {
    const opened = isRestaurantOpen();

    return (
        <header className="header">
            <div className="header-container">
                <Link
                    to="/"
                    className="header-logo"
                >
                    <img
                        src={restaurant.logo}
                        alt={restaurant.name}
                    />
                </Link>

                <nav className="header-navigation">
                    <a href="#sobre">Sobre</a>

                    <a href="#menu">Cardápio</a>

                    <a href="#avaliacoes">
                        Quem Provou
                    </a>

                    <a href="#contato">Contato</a>
                </nav>

                <div className="header-actions">
                    <Link
                        to="/catalogo"
                        className="header-button header-button-outline"
                    >
                        AGENDAR PEDIDO
                    </Link>

                    <a
                        href={restaurant.orderUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="header-button header-button-primary"
                    >
                        PEDIR AGORA
                    </a>
                </div>
            </div>
        </header>
    );
}

export default Header;