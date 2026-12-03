import { motion } from "framer-motion";
import "./Story.css";

function Story() {
    return (
        <section className="story">

            <div className="container story-container">

                <motion.div
                    className="story-text"
                    initial={{ opacity: 0, x: -80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: .8 }}
                >

                    <span>DESDE 2019</span>

                    <h2>
                        UMA MARCA
                        <br />
                        FEITA PARA
                        <br />
                        MARCAR MOMENTOS.
                    </h2>

                    <p>

                        A Apollos nasceu com um objetivo simples:
                        criar hambúrgueres artesanais preparados com ingredientes selecionados,
                        atenção aos detalhes e uma identidade própria.

                        Hoje, mais do que vender hambúrgueres,
                        buscamos entregar uma experiência que começa muito antes da primeira mordida.

                    </p>

                </motion.div>

                <motion.div
                    className="story-image"
                    initial={{ opacity: 0, x: 80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: .8 }}
                >

                    <img src="/burger.png" alt="" />

                </motion.div>

            </div>

        </section>
    );
}

export default Story;