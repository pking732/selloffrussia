import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from '../UI/Button';
import './Hero.css';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="hero">
      <div className="container">
        <motion.div
          className="hero__content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 className="hero__title" variants={itemVariants}>
            Оптово-розничные поставки из Китая
          </motion.h1>
          <motion.p className="hero__subtitle" variants={itemVariants}>
            Электроника, одежда, косметика и многое другое. Белая доставка для
            селлеров под ключ. Продажа на маркетплейсах в РФ.
          </motion.p>
          <motion.div
            className="hero__actions"
            variants={itemVariants}
          >
            <Link to="/services">
              <Button size="large" variant="primary">
                Наши услуги
                <ArrowRight size={20} aria-hidden="true" />
              </Button>
            </Link>
            <Link to="/contacts">
              <Button size="large" variant="secondary">
                Связаться с нами
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
      <div className="hero__background" aria-hidden="true" />
    </section>
  );
};

export default Hero;
