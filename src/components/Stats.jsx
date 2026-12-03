import { motion } from "framer-motion";
import "./Stats.css";

function Stats() {
    return (
        <section className="stats">

            <motion.div
                className="stats-card"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: .7 }}
            >

                <div>

                    <h2>7+</h2>

                    <span>Anos criando experiências</span>

                </div>

                <div>

                    <h2>4.6 ★</h2>

                    <span>Avaliação no Google</span>

                </div>

                <div>

                    <h2>66+</h2>

                    <span>Avaliações Reais</span>

                </div>

            </motion.div>

        </section>
    );
}

export default Stats;