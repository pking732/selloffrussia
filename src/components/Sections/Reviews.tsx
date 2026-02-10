import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { reviews } from '../../data/reviews';
import Card from '../UI/Card';
import './Reviews.css';

const Reviews = () => {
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
    <section className="reviews">
      <div className="container">
        <motion.div
          className="reviews__header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="reviews__title">Отзывы наших клиентов</h2>
          <p className="reviews__description">
            Что говорят о нас наши партнеры
          </p>
        </motion.div>
        <motion.div
          className="reviews__grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {reviews.map((review) => (
            <Card key={review.id} className="review-card">
              <div className="review-card__rating">
                {Array.from({ length: review.rating }).map((_, index) => (
                  <Star
                    key={index}
                    size={20}
                    fill="#dc2626"
                    color="#dc2626"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="review-card__text">{review.text}</p>
              <div className="review-card__author">
                <div>
                  <div className="review-card__name">{review.name}</div>
                  {review.company && (
                    <div className="review-card__company">{review.company}</div>
                  )}
                </div>
                {review.date && (
                  <div className="review-card__date">
                    {new Date(review.date).toLocaleDateString('ru-RU', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                )}
              </div>
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Reviews;
