/**
 * wa.me link with the visitor's message written out.
 * @param {string} number business WhatsApp number with country code
 * @param {{ name: string, phone: string, product?: string, message: string }} v
 */
export function whatsappLink(number, { name, phone, product, message }) {
  const text = [
    "New enquiry from the website",
    "",
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    product ? `Product: ${product}` : null,
    "",
    message.trim(),
  ]
    .filter((line) => line !== null)
    .join("\n");
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}
