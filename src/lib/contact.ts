export const businessWhatsApp = "5515936182763";

export function whatsappLink(message: string) {
  return `https://wa.me/${businessWhatsApp}?text=${encodeURIComponent(message)}`;
}

export function eventMessage(productName?: string) {
  return productName
    ? `Olá! Vim pelo site da JBX e quero entender se o ${productName} combina com a operação da minha empresa.`
    : "Olá! Vim pelo site da JBX e quero conversar sobre como organizar o atendimento e as vendas da minha empresa.";
}
