const whatsappNumber = '5551999641868';
const defaultMessage = 'Olá Débora! Quero comprar um(a) produto do catálogo de Natal da Doce Memória.';

document.querySelectorAll('.product-card .btn-dark').forEach((button) => {
  button.addEventListener('click', () => {
    const productName = button.closest('.product-card')?.querySelector('h3')?.textContent?.trim();
    const message = productName
      ? `Olá Débora! quero comprar um(a) "${productName}" do catálogo de Natal da Doce Memória.`
      : defaultMessage;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
});
