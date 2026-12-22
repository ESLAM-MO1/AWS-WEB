export function formatPrice(price: number, currencySymbol: string) {
  return `${new Intl.NumberFormat("en-US").format(price)} ${currencySymbol}`;
}

export function whatsappLink(number: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}`;
}

export function telegramLink(handle: string) {
  const clean = handle.trim().replace(/^https?:\/\/t\.me\//i, "").replace(/^@/, "");
  return `https://t.me/${clean}`;
}

export function whatsappMessageLink(number: string, message: string) {
  return `${whatsappLink(number)}?text=${encodeURIComponent(message)}`;
}
