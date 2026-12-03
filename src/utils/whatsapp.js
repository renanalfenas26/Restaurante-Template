import formatCurrency from "./formatCurrency.js";

function createWhatsAppMessage({
    cart,
    total,
    customer,
}) {
    const productsMessage = cart
        .map((item) => {
            const subtotal = item.price * item.quantity;

            return [
                `${item.quantity}x ${item.name}`,
                `Valor: ${formatCurrency(subtotal)}`,
            ].join("\n");
        })
        .join("\n\n");

    const addressComplement = customer.complement
        ? `\nComplemento: ${customer.complement}`
        : "";

    const reference = customer.reference
        ? `\nReferência: ${customer.reference}`
        : "";
    const data = new Date();
const formatado = data.toLocaleDateString('pt-BR', {
  day: '2-digit',
  month: '2-digit'
});

    return `
Olá! Gostaria de reservar este pedido.

*DADOS DO CLIENTE*

Nome: ${customer.name}
Telefone: ${customer.phone}
Data do pedido: ${formatado}

*ENDEREÇO DE ENTREGA*

Endereço: ${customer.address}
Número: ${customer.number}${addressComplement}${reference}

*FORMA DE PAGAMENTO*

${customer.payment}

*PEDIDO*

${productsMessage}

*TOTAL: ${formatCurrency(total)}*

Entrei em contato fora do horário de funcionamento.

Gostaria que confirmassem meu pedido assim que a loja abrir.


Obrigado!
    `.trim();
}

function createWhatsAppUrl({
    phone,
    cart,
    total,
    customer,
}) {
    const message = createWhatsAppMessage({
        cart,
        total,
        customer,
    });

    const formattedPhone = phone.replace(/\D/g, "");

    return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(
        message,
    )}`;
}

export {
    createWhatsAppMessage,
    createWhatsAppUrl,
};