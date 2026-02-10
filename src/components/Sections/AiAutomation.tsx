import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Card from '../UI/Card';
import Button from '../UI/Button';
import './AiAutomation.css';

const AiAutomation = () => {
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
    <section className="ai-automation">
      <div className="container">
        <motion.div
          className="ai-automation__header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="ai-automation__title">
            Внедрение ИИ агента по автоматизации продаж
          </h2>
          <p className="ai-automation__description">
            Экономия от 125 000 руб. в месяц. Построим ИИ ассистента, ИИ
            продажника и ИИ аналитика под ваши процессы.
          </p>
        </motion.div>
        <motion.div
          className="ai-automation__grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          <Card className="ai-automation-card">
            <h3 className="ai-automation-card__title">ИИ ассистент</h3>
            <p className="ai-automation-card__description">
              Автоматизирует ответы, собирает заявки и снимает рутинные задачи с
              команды.
            </p>
          </Card>
          <Card className="ai-automation-card">
            <h3 className="ai-automation-card__title">ИИ продажник</h3>
            <p className="ai-automation-card__description">
              Ведет диалоги, повышает конверсию и помогает закрывать сделки
              быстрее.
            </p>
          </Card>
          <Card className="ai-automation-card">
            <h3 className="ai-automation-card__title">ИИ аналитик</h3>
            <p className="ai-automation-card__description">
              Показывает узкие места в воронке и дает рекомендации по росту
              продаж.
            </p>
          </Card>
        </motion.div>
        <motion.div
          className="ai-automation__cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="ai-automation__cta-text">
            Заказывайте обратный звонок, чтобы узнать подробности.
          </p>
          <Link to="/contacts">
            <Button size="large" variant="primary">
              Заказать обратный звонок
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default AiAutomation;
