import { motion } from 'framer-motion';
import { Target, Users, Award, TrendingUp } from 'lucide-react';
import Card from '../components/UI/Card';
import './About.css';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Наша миссия',
      description:
        'Обеспечить российский бизнес качественными товарами из Китая с полным комплексом услуг от закупки до продажи.',
    },
    {
      icon: Users,
      title: 'Наша команда',
      description:
        'Опытные специалисты в области логистики, таможенного оформления и продаж на маркетплейсах. Работаем с 2015 года.',
    },
    {
      icon: Award,
      title: 'Наши достижения',
      description:
        'Более 1000 успешных проектов, довольные клиенты по всей России, партнерства с ведущими производителями Китая.',
    },
    {
      icon: TrendingUp,
      title: 'Наше развитие',
      description:
        'Постоянно расширяем ассортимент, оптимизируем процессы и внедряем новые технологии для лучшего сервиса.',
    },
  ];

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
    <div className="about-page">
      <div className="container">
        <motion.div
          className="about-page__header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="about-page__title">О компании</h1>
          <p className="about-page__subtitle">
            ПродажOFF — ваш надежный партнер в поставках товаров из Китая
          </p>
        </motion.div>

        <motion.div
          className="about-page__content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <section className="about-page__section">
            <h2 className="about-page__section-title">Наша история</h2>
            <p className="about-page__text">
              Компания ПродажOFF была основана в 2015 году с целью упростить
              процесс закупки и доставки товаров из Китая для российского
              бизнеса. За годы работы мы наладили прямые контакты с ведущими
              производителями Китая, создали эффективную логистическую сеть и
              разработали комплексные решения для селлеров.
            </p>
            <p className="about-page__text">
              Сегодня мы предлагаем полный спектр услуг: от закупки товаров до
              продажи на маркетплейсах, таможенного оформления и белой доставки.
              Наша команда профессионалов готова помочь вам на каждом этапе
              вашего бизнеса.
            </p>
          </section>

          <motion.div
            className="about-page__values"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="value-card">
                  <div className="value-card__icon">
                    <IconComponent size={48} />
                  </div>
                  <h3 className="value-card__title">{value.title}</h3>
                  <p className="value-card__description">{value.description}</p>
                </Card>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
