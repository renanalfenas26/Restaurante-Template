import { motion } from "framer-motion";
import "./CTA.css";

function CTA(){

    return(

        <section className="cta">

            <motion.div

                className="cta-box"

                initial={{opacity:0,scale:.9}}

                whileInView={{opacity:1,scale:1}}

                viewport={{once:true}}

                transition={{duration:.6}}

            >

                <span>

                    APOLLOS EXPERIENCE

                </span>

                <h2>

                    SUA PRÓXIMA
                    EXPERIÊNCIA
                    COMEÇA AQUI.

                </h2>

                <p>

                    Descubra por que tantas pessoas escolhem a Apollos para transformar um simples lanche em um momento especial.

                </p>

                <a

                    href="https://app.anota.ai/m/0-SoZtg3w"

                    target="_blank"

                >

                    PEDIR AGORA

                </a>

            </motion.div>

        </section>

    )

}

export default CTA