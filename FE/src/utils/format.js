export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function maskProductKey(key) {
  const parts = key.split('-');
  if (parts.length !== 3) return key;
  return `${parts[0]}-****-${parts[2]}`;
}

export function unmaskProductKey(key) {
  // This would only work if we have the full key stored elsewhere
  // For now, just return the masked key
  return key;
}
