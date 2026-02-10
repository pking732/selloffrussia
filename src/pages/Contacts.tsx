import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Hash } from 'lucide-react';
import ContactForm from '../components/Forms/ContactForm';
import ContactMap from '../components/Sections/ContactMap';
import './Contacts.css';

const Contacts = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Телефон',
      content: '+7 (916) 215-80-72',
      link: 'tel:+79162158072',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'selloffrussia@gmail.com',
      link: 'mailto:selloffrussia@gmail.com',
    },
    {
      icon: MapPin,
      title: 'Адрес',
      content: 'г. Саратов',
      link: null,
    },
    {
      icon: Hash,
      title: 'ИНН',
      content: '645116646884',
      link: null,
    },
  ];

  return (
    <div className="contacts-page">
      <div className="container">
        <motion.div
          className="contacts-page__header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="contacts-page__title">Контакты</h1>
          <p className="contacts-page__description">
            Свяжитесь с нами любым удобным способом
          </p>
        </motion.div>

        <div className="contacts-page__content">
          <motion.div
            className="contacts-page__info"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h2 className="contacts-page__subtitle">Контактная информация</h2>
            <div className="contacts-page__info-grid">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <motion.div
                    key={index}
                    className="contact-info-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                  >
                    <div className="contact-info-card__icon">
                      <IconComponent size={24} />
                    </div>
                    <h3 className="contact-info-card__title">{info.title}</h3>
                    {info.link ? (
                      <a
                        href={info.link}
                        className="contact-info-card__content"
                      >
                        {info.content}
                      </a>
                    ) : (
                      <span className="contact-info-card__content">
                        {info.content}
                      </span>
                    )}
                  </motion.div>
                );
              })}
            </div>

            <div className="contacts-page__map">
              <h2 className="contacts-page__subtitle">Логистические маршруты</h2>
              <ContactMap />
            </div>
          </motion.div>

          <motion.div
            className="contacts-page__form"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <h2 className="contacts-page__subtitle">Отправить сообщение</h2>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
