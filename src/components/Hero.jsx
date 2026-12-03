import { motion } from "framer-motion";
import "./Hero.css";

function Hero() {

    return (

        <section className="hero">

            <video
                autoPlay
                muted
                loop
                playsInline
                className="background-video"
            >
                <source src="/hero.mp4" type="video/mp4"/>
            </video>

            <div className="overlay"></div>

            <div className="hero-content">

                <motion.div

                        initial={{

                        opacity:0,

                        y:80

                        }}

                        animate={{

                        opacity:1,

                        y:0

                        }}

                        transition={{

                        duration:1

                        }}

                >

                    <span className="tag">

                        ALTO EM INGREDIENTES SELECIONADOS

                    </span>

                    <h1>

                    O SABOR
                    <br/>

                    QUE MARCA
                    <br/>

                    MEMÓRIAS

                    </h1>

                    <p>

                    Muito mais do que um hambúrguer.

                    Criamos experiências que começam no Instagram e continuam até o último clique no pedido.

                    </p>

                    <a

                        href="https://app.anota.ai/m/0-SoZtg3w"

                        target="_blank"

                        className="hero-button"

                    >

                        PEDIR AGORA

                    </a>

                </motion.div>

                <motion.img

                        animate={{

                        y:[0,-15,0]

                        }}

                        transition={{

                        duration:4,

                        repeat:Infinity,

                        ease:"easeInOut"

                        }}

                />

            </div>

        </section>

    );

}

export default Hero;