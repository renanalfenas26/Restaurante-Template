import "./StatusBar.css";

import restaurant from "../data/restaurant";
import isRestaurantOpen from "../utils/isOpen";

import { Link } from "react-router-dom";

function StatusBar() {

    const opened = isRestaurantOpen();

    return (

        <div className={`status-bar ${opened ? "open" : "closed"}`}>

            <div className="status-container">

                <div className="status-info">

                    <span>

                        {opened ? "🟢 ABERTO AGORA" : "🔴 FECHADO"}

                    </span>

                    <p>

                        {

                            opened

                                ? "Recebendo pedidos normalmente."

                                : `Abrimos às ${restaurant.openingHour}:00. Monte seu pedido agora e deixe agendado`

                        }

                    </p>

                </div>

                {

                    opened ? (

                        <a

                            href={restaurant.orderUrl}

                            target="_blank"

                            rel="noreferrer"

                            className="status-button"

                        >

                            PEDIR AGORA

                        </a>

                    ) : (

                        <Link

                            to="/catalogo"

                            className="status-button"

                        >

                            AGENDAR PEDIDO

                        </Link>

                    )

                }

            </div>

        </div>

    );

}

export default StatusBar;