import { useState } from "react";

import { useCart } from "../context/CartContext.jsx";
import restaurant from "../data/restaurant.js";
import { createWhatsAppUrl } from "../utils/whatsapp.js";
import formatCurrency from "../utils/formatCurrency.js";

import "./CheckoutForm.css";

const initialFormData = {
    name: "",
    phone: "",
    address: "",
    number: "",
    complement: "",
    reference: "",
    payment: "",
};

function CheckoutForm() {
    const {
        cart,
        total,
        quantity,
    } = useCart();

    const [formData, setFormData] = useState(initialFormData);
    const [error, setError] = useState("");

    function handleChange(event) {
        const {
            name,
            value,
        } = event.target;

        setFormData((currentData) => ({
            ...currentData,
            [name]: value,
        }));

        setError("");
    }

    function validateForm() {
        if (quantity === 0) {
            return "Adicione pelo menos um produto ao carrinho.";
        }

        if (!formData.name.trim()) {
            return "Informe seu nome.";
        }

        if (!formData.phone.trim()) {
            return "Informe seu telefone.";
        }

        if (!formData.address.trim()) {
            return "Informe o endereço de entrega.";
        }

        if (!formData.number.trim()) {
            return "Informe o número do endereço.";
        }

        if (!formData.payment) {
            return "Selecione a forma de pagamento.";
        }

        return "";
    }

    function handleSubmit(event) {
        event.preventDefault();

        const validationError = validateForm();

        if (validationError) {
            setError(validationError);
            return;
        }

        const whatsappUrl = createWhatsAppUrl({
            phone: restaurant.whatsapp,
            cart,
            total,
            customer: formData,
        });

        window.open(
            whatsappUrl,
            "_blank",
            "noopener,noreferrer",
        );
    }

    return (
        <section
            className="checkout"
            id="checkout"
        >
            <div className="checkout-heading">
                <span>FINALIZE SUA RESERVA</span>

                <h2>Dados para confirmação</h2>

                <p>
                    Preencha as informações abaixo. O pedido será enviado
                    para o WhatsApp da hamburgueria e confirmado pela equipe.
                </p>
            </div>

            <div className="checkout-layout">
                <form
                    className="checkout-form"
                    onSubmit={handleSubmit}
                >
                    <div className="checkout-form-section">
                        <div className="checkout-section-heading">
                            <span>01</span>

                            <div>
                                <h3>Dados pessoais</h3>

                                <p>
                                    Informe quem está realizando o pedido.
                                </p>
                            </div>
                        </div>

                        <div className="checkout-fields">
                            <label className="checkout-field checkout-field-full">
                                <span>Nome</span>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Digite seu nome"
                                    autoComplete="name"
                                />
                            </label>

                            <label className="checkout-field checkout-field-full">
                                <span>Telefone</span>

                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="(21) 99999-9999"
                                    autoComplete="tel"
                                />
                            </label>
                        </div>
                    </div>

                    <div className="checkout-form-section">
                        <div className="checkout-section-heading">
                            <span>02</span>

                            <div>
                                <h3>Endereço de entrega</h3>

                                <p>
                                    Informe para onde o pedido deverá ser enviado.
                                </p>
                            </div>
                        </div>

                        <div className="checkout-fields">
                            <label className="checkout-field checkout-field-address">
                                <span>Endereço</span>

                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="Rua, avenida ou praça"
                                    autoComplete="street-address"
                                />
                            </label>

                            <label className="checkout-field checkout-field-number">
                                <span>Número</span>

                                <input
                                    type="text"
                                    name="number"
                                    value={formData.number}
                                    onChange={handleChange}
                                    placeholder="123"
                                />
                            </label>

                            <label className="checkout-field">
                                <span>Complemento</span>

                                <input
                                    type="text"
                                    name="complement"
                                    value={formData.complement}
                                    onChange={handleChange}
                                    placeholder="Apartamento, bloco..."
                                />
                            </label>

                            <label className="checkout-field">
                                <span>Referência</span>

                                <input
                                    type="text"
                                    name="reference"
                                    value={formData.reference}
                                    onChange={handleChange}
                                    placeholder="Próximo a..."
                                />
                            </label>
                        </div>
                    </div>

                    <div className="checkout-form-section">
                        <div className="checkout-section-heading">
                            <span>03</span>

                            <div>
                                <h3>Forma de pagamento</h3>

                                <p>
                                    Escolha como deseja realizar o pagamento.
                                </p>
                            </div>
                        </div>

                        <div className="checkout-payment-options">
                            <label
                                className={`checkout-payment-option ${
                                    formData.payment === "PIX na confirmação"
                                        ? "selected"
                                        : ""
                                }`}
                            >
                                <input
                                    type="radio"
                                    name="payment"
                                    value="PIX na confirmação"
                                    checked={
                                        formData.payment ===
                                        "PIX na confirmação"
                                    }
                                    onChange={handleChange}
                                />

                                <span className="checkout-payment-icon">
                                    PIX
                                </span>

                                <div>
                                    <strong>PIX na confirmação</strong>

                                    <p>
                                        A loja enviará os dados do PIX ao
                                        confirmar o pedido.
                                    </p>
                                </div>
                            </label>

                            <label
                                className={`checkout-payment-option ${
                                    formData.payment === "Pagar na entrega"
                                        ? "selected"
                                        : ""
                                }`}
                            >
                                <input
                                    type="radio"
                                    name="payment"
                                    value="Pagar na entrega"
                                    checked={
                                        formData.payment ===
                                        "Pagar na entrega"
                                    }
                                    onChange={handleChange}
                                />

                                <span className="checkout-payment-icon">
                                    R$
                                </span>

                                <div>
                                    <strong>Pagar na entrega</strong>

                                    <p>
                                        O pagamento será realizado quando o
                                        pedido chegar.
                                    </p>
                                </div>
                            </label>
                        </div>
                    </div>

                    {error && (
                        <div
                            className="checkout-error"
                            role="alert"
                        >
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="checkout-submit-button"
                        disabled={quantity === 0}
                    >
                        RESERVAR PELO WHATSAPP
                    </button>

                    <p className="checkout-disclaimer">
                        O envio da mensagem não confirma automaticamente o
                        pedido. A equipe da hamburgueria entrará em contato
                        para confirmar disponibilidade, horário e entrega.
                    </p>
                </form>

                <aside className="checkout-summary">
                    <span>RESUMO DA RESERVA</span>

                    <h3>Seu pedido</h3>

                    {quantity === 0 ? (
                        <p className="checkout-summary-empty">
                            Seu carrinho ainda está vazio.
                        </p>
                    ) : (
                        <>
                            <div className="checkout-summary-products">
                                {cart.map((item) => (
                                    <div
                                        className="checkout-summary-item"
                                        key={item.id}
                                    >
                                        <div>
                                            <strong>
                                                {item.quantity}x {item.name}
                                            </strong>

                                            <span>
                                                {formatCurrency(item.price)}{" "}
                                                cada
                                            </span>
                                        </div>

                                        <strong>
                                            {formatCurrency(
                                                item.price * item.quantity,
                                            )}
                                        </strong>
                                    </div>
                                ))}
                            </div>

                            <div className="checkout-summary-total">
                                <span>Total</span>

                                <strong>
                                    {formatCurrency(total)}
                                </strong>
                            </div>
                        </>
                    )}

                    <div className="checkout-summary-notice">
                        <strong>Como funciona?</strong>

                        <p>
                            O pedido será enviado pelo WhatsApp e ficará
                            aguardando a confirmação da equipe.
                        </p>
                    </div>
                </aside>
            </div>
        </section>
    );
}

export default CheckoutForm;