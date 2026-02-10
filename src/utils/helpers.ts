/**
 * Форматирование номера телефона
 */
export const formatPhone = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 11 && cleaned.startsWith('8')) {
    return `+7${cleaned.slice(1)}`;
  }
  if (cleaned.length === 10) {
    return `+7${cleaned}`;
  }
  return phone;
};

/**
 * Валидация российского номера телефона
 */
export const isValidRussianPhone = (phone: string): boolean => {
  const cleaned = phone.replace(/\D/g, '');
  // Проверка на российский номер: начинается с 7 или 8, длина 11 цифр
  // или начинается без кода, длина 10 цифр
  return (
    (cleaned.length === 11 && (cleaned.startsWith('7') || cleaned.startsWith('8'))) ||
    cleaned.length === 10
  );
};

/**
 * Форматирование даты
 */
export const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Обрезка текста с многоточием
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
};
