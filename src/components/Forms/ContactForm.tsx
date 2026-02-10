import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { ContactFormData } from '../../data/types';
import { services } from '../../data/services';
import { sendEmail } from '../../utils/emailService';
import Button from '../UI/Button';
import { Input, Textarea } from '../UI/Input';
import './ContactForm.css';

const schema = yup.object({
  name: yup
    .string()
    .required('Имя обязательно для заполнения')
    .min(2, 'Имя должно содержать минимум 2 символа'),
  phone: yup
    .string()
    .required('Телефон обязателен для заполнения')
    .matches(
      /^(\+7|8)?[\s-]?\(?[489][0-9]{2}\)?[\s-]?[0-9]{3}[\s-]?[0-9]{2}[\s-]?[0-9]{2}$/,
      'Введите корректный российский номер телефона'
    ),
  email: yup
    .string()
    .required('Email обязателен для заполнения')
    .email('Введите корректный email адрес'),
  message: yup.string(),
  service: yup.string(),
});

type FormData = yup.InferType<typeof schema>;

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const ContactForm = () => {
  const [status, setStatus] = useState<FormStatus>('idle');
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setStatus('submitting');
    try {
      const formData: ContactFormData = {
        name: data.name,
        phone: data.phone,
        email: data.email,
        message: data.message,
        service: data.service,
      };

      const success = await sendEmail(formData);

      if (success) {
        setStatus('success');
        reset();
        setTimeout(() => {
          setStatus('idle');
        }, 5000);
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Ошибка отправки формы:', error);
      setStatus('error');
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit(onSubmit)}>
      <Input
        label="Имя"
        {...register('name')}
        error={errors.name?.message}
        required
        placeholder="Введите ваше имя"
      />

      <Input
        label="Телефон"
        type="tel"
        {...register('phone')}
        error={errors.phone?.message}
        required
        placeholder="+7 (999) 999-99-99"
      />

      <Input
        label="Email"
        type="email"
        {...register('email')}
        error={errors.email?.message}
        required
        placeholder="example@mail.ru"
      />

      <div className="contact-form__field">
        <label htmlFor="service" className="input-label">
          Услуга
        </label>
        <select
          id="service"
          {...register('service')}
          className="contact-form__select"
        >
          <option value="">Выберите услугу (необязательно)</option>
          {services.map((service) => (
            <option key={service.id} value={service.title}>
              {service.title}
            </option>
          ))}
        </select>
      </div>

      <Textarea
        label="Сообщение"
        {...register('message')}
        error={errors.message?.message}
        placeholder="Расскажите о вашем проекте..."
        rows={5}
      />

      {status === 'success' && (
        <div className="contact-form__message contact-form__message--success">
          <CheckCircle size={20} aria-hidden="true" />
          <span>Сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время.</span>
        </div>
      )}

      {status === 'error' && (
        <div className="contact-form__message contact-form__message--error">
          <AlertCircle size={20} aria-hidden="true" />
          <span>
            Произошла ошибка при отправке. Пожалуйста, попробуйте еще раз или
            свяжитесь с нами по телефону.
          </span>
        </div>
      )}

      <Button
        type="submit"
        variant="primary"
        size="large"
        isLoading={status === 'submitting'}
        className="contact-form__submit"
      >
        Отправить
      </Button>
    </form>
  );
};

export default ContactForm;
