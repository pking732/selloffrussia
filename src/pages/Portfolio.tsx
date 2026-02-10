import { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioItems } from '../data/portfolio';
import Card from '../components/UI/Card';
import './Portfolio.css';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    'all',
    ...Array.from(new Set(portfolioItems.map((item) => item.category))),
  ];

  const filteredItems =
    selectedCategory === 'all'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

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
    <div className="portfolio-page">
      <div className="container">
        <motion.div
          className="portfolio-page__header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="portfolio-page__title">Портфолио</h1>
          <p className="portfolio-page__description">
            Примеры наших успешных проектов и кейсов
          </p>
        </motion.div>

        <motion.div
          className="portfolio-page__filters"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {categories.map((category) => (
            <button
              key={category}
              className={`portfolio-page__filter ${
                selectedCategory === category
                  ? 'portfolio-page__filter--active'
                  : ''
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category === 'all' ? 'Все' : category}
            </button>
          ))}
        </motion.div>

        <motion.div
          className="portfolio-page__grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          key={selectedCategory}
        >
          {filteredItems.map((item) => (
            <Card key={item.id} className="portfolio-card">
              <div className="portfolio-card__category">{item.category}</div>
              <h3 className="portfolio-card__title">{item.title}</h3>
              <p className="portfolio-card__description">{item.description}</p>
            </Card>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Portfolio;
