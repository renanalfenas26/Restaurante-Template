import { motion } from "framer-motion";
import "./About.css";
import restaurant from "../data/restaurant.js";

function About(){

    const {orderUrl} = restaurant;

    return(

        <section className="about" id="sobre">

            <div className="about-container">

                <motion.div

                    initial={{opacity:0,x:-80}}

                    whileInView={{opacity:1,x:0}}

                    viewport={{once:true}}

                    transition={{duration:.7}}

                    className="about-image"

                >

                    <img src="/burger2.jpg" alt="" />

                </motion.div>

                <motion.div

                    initial={{opacity:0,x:80}}

                    whileInView={{opacity:1,x:0}}

                    viewport={{once:true}}

                    transition={{duration:.7}}

                    className="about-content"

                >

                    <span>

                        NOSSA ESSÊNCIA

                    </span>

                    <h2>

                        MUITO MAIS DO QUE
                        UM HAMBÚRGUER.

                    </h2>

                    <p>

                        Cada detalhe da Apollos foi pensado para transformar um simples pedido em uma experiência.
                        Dos ingredientes selecionados ao cuidado com cada montagem, nossa missão sempre foi entregar qualidade e personalidade em cada hambúrguer.

                    </p>

                    <a href={orderUrl} className="btn">

                        PEDIR AGORA

                    </a>

                </motion.div>

            </div>

        </section>

    )

}

export default About