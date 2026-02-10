import { motion } from 'framer-motion';
import { services } from '../../data/services';
import Card from '../UI/Card';
import './Services.css';

interface ServicesProps {
  limit?: number;
  showAll?: boolean;
}

const Services = ({ limit, showAll = false }: ServicesProps) => {
  const displayServices = limit ? services.slice(0, limit) : services;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <section className="services">
      <div className="container">
        {showAll && (
          <motion.div
            className="services__header"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="services__title">Наши услуги</h2>
            <p className="services__description">
              Комплексные решения для вашего бизнеса
            </p>
          </motion.div>
        )}
        <motion.div
          className="services__grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {displayServices.map((service) => (
            <Card key={service.id} className="service-card">
              <div className="service-card__content">
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__description">{service.description}</p>
                <div className="service-card__price">{service.price}</div>
                <ul className="service-card__features">
                  {service.features.map((feature, index) => (
                    <li key={index} className="service-card__feature">
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
