import "./Footer.css";

function Footer() {
    return (
        <footer className="footer" id="contato">

            <img src="/logo.png" alt="Apollos" />

            <p>
                Muito mais do que hambúrgueres.
                Uma experiência feita em Duque de Caxias.
            </p>

            <div className="footer-links">

                <a
                    href=""
                    target="_blank"
                >
                    Instagram
                </a>

                <a
                    href="/catalogo"
                    target="_blank"
                >
                    Pedir Agora
                </a>

            </div>

            <small>

                © 2026 Apollos Hamburgueria

            </small>

        </footer>
    );
}

export default Footer;