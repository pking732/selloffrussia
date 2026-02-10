import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import './Card.css';

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'outlined' | 'elevated';
  onClick?: () => void;
}

const Card = ({
  children,
  className = '',
  variant = 'default',
  onClick,
}: CardProps) => {
  const cardClasses = `card card--${variant} ${className}`.trim();

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  const Component = onClick ? motion.button : motion.div;

  return (
    <Component
      className={cardClasses}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      onClick={onClick}
      whileHover={onClick ? { y: -4 } : undefined}
    >
      {children}
    </Component>
  );
};

export default Card;
