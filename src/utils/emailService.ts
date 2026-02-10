import emailjs from '@emailjs/browser';
import { ContactFormData } from '../data/types';

// Инициализация EmailJS (ключи нужно будет настроить)
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

export const sendEmail = async (
  data: ContactFormData
): Promise<boolean> => {
  try {
    // Проверка наличия ключей
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      console.warn(
        'EmailJS ключи не настроены. Используйте переменные окружения VITE_EMAILJS_*'
      );
      // В режиме разработки возвращаем успех для тестирования
      if (import.meta.env.DEV) {
        console.log('Форма отправлена (режим разработки):', data);
        return true;
      }
      return false;
    }

    // Инициализация EmailJS
    emailjs.init(EMAILJS_PUBLIC_KEY);

    // Отправка письма
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      from_name: data.name,
      from_email: data.email,
      phone: data.phone,
      message: data.message || '',
      service: data.service || '',
    });

    return true;
  } catch (error) {
    console.error('Ошибка отправки письма:', error);
    return false;
  }
};

// Альтернативная функция для отправки через собственный API
export const sendEmailViaAPI = async (
  data: ContactFormData
): Promise<boolean> => {
  try {
    const API_URL = import.meta.env.VITE_API_URL || '/api/contact';

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return true;
  } catch (error) {
    console.error('Ошибка отправки через API:', error);
    return false;
  }
};
