// Convierte minutos en un texto legible de duración.
export function formatDuration(minutes: number | string | undefined): string {
  const hours = Math.floor(Number(minutes) / 60);
  if (!Number.isFinite(hours)) return "0 hours";
  return `${hours} ${hours === 1 ? "hour" : "hours"}`;
}

// Convierte el precio interno en libras estimadas.
export function formatPrice(price: number | string | undefined): string {
  const pounds = Math.ceil(Number(price) / 40);
  if (!Number.isFinite(pounds)) return "0 pounds";
  return `${pounds} ${pounds === 1 ? "pound" : "pounds"}`;
}
