import { motion } from 'framer-motion';
import {
  Truck,
  Clock,
  FileCheck,
  ShieldCheck,
  UserCheck,
  Handshake,
} from 'lucide-react';
import { advantages } from '../../data/advantages';
import Card from '../UI/Card';
import './Advantages.css';

const iconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  truck: Truck,
  clock: Clock,
  'file-check': FileCheck,
  'shield-check': ShieldCheck,
  'user-check': UserCheck,
  handshake: Handshake,
};

const Advantages = () => {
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
    <section className="advantages">
      <div className="container">
        <motion.div
          className="advantages__header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="advantages__title">Наши преимущества</h2>
          <p className="advantages__description">
            Почему выбирают именно нас
          </p>
        </motion.div>
        <motion.div
          className="advantages__grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {advantages.map((advantage) => {
            const IconComponent = iconMap[advantage.icon] || Truck;
            return (
              <Card key={advantage.id} className="advantage-card">
                <div className="advantage-card__icon">
                  <IconComponent size={48} />
                </div>
                <h3 className="advantage-card__title">{advantage.title}</h3>
                <p className="advantage-card__description">
                  {advantage.description}
                </p>
              </Card>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Advantages;
