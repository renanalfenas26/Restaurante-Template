import { motion } from "framer-motion";
import { Star } from "lucide-react";
import "./Reviews.css";

const reviews = [
    {
        name: "Carlos Henrique",
        text: "Um dos melhores hambúrgueres que já comi. Atendimento excelente e ingredientes de qualidade."
    },
    {
        name: "Amanda Oliveira",
        text: "Sempre que peço na Apollos fico impressionada com a qualidade. Recomendo muito!"
    },
    {
        name: "Matheus Souza",
        text: "Hambúrguer enorme, sabor incrível e entrega rápida. Vale muito a pena."
    },
    {
        name: "Carlos de Souza",
        text: "Hambúrguer enorme, sabor incrível e entrega rápida. Vale muito a pena."
    }
];

function Reviews() {
    return (
        <section className="reviews" id="avaliacoes">

            <div className="container">

                <span>AVALIAÇÕES</span>

                <h2>
                    QUEM PROVA,
                    <br />
                    VOLTA.
                </h2>

                <p>
                    A melhor propaganda sempre será a experiência de quem já experimentou.
                </p>

                <div className="review-grid">

                    {reviews.map((review, index) => (

                        <motion.div
                            key={index}
                            className="review-card"
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: .6, delay: index * .2 }}
                        >

                            <div className="stars">

                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={18}
                                        fill="#F5C242"
                                        color="#F5C242"
                                    />
                                ))}

                            </div>

                            <p>

                                "{review.text}"

                            </p>

                            <strong>

                                {review.name}

                            </strong>

                        </motion.div>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default Reviews;