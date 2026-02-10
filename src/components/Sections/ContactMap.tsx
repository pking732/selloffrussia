import { useState } from 'react';
import { motion } from 'framer-motion';
import './ContactMap.css';

const ContactMap = () => {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);

  const regions = [
    { id: 'china', name: 'Китай', x: 200, y: 100 },
    { id: 'russia', name: 'Россия', x: 150, y: 50 },
  ];

  const handleRegionHover = (id: string) => {
    setActiveRegion(id);
  };

  const handleRegionLeave = () => {
    setActiveRegion(null);
  };

  return (
    <div className="contact-map">
      <motion.svg
        viewBox="0 0 400 200"
        className="contact-map__svg"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {/* Фон */}
        <rect width="400" height="200" fill="#1a1a1a" />

        {/* Линия маршрута */}
        <motion.path
          d="M 200 100 L 150 50"
          stroke="#dc2626"
          strokeWidth="3"
          strokeDasharray="5,5"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        />

        {/* Стрелка */}
        <motion.polygon
          points="145,45 155,50 145,55"
          fill="#dc2626"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 1 }}
        />

        {/* Точки регионов */}
        {regions.map((region) => (
          <g key={region.id}>
            <motion.circle
              cx={region.x}
              cy={region.y}
              r="15"
              fill={activeRegion === region.id ? '#dc2626' : '#dc2626'}
              stroke="#ffffff"
              strokeWidth="2"
              onMouseEnter={() => handleRegionHover(region.id)}
              onMouseLeave={handleRegionLeave}
              className="contact-map__region"
              whileHover={{ scale: 1.2 }}
              transition={{ duration: 0.2 }}
            />
            <motion.text
              x={region.x}
              y={region.y + 35}
              textAnchor="middle"
              fill="#ffffff"
              fontSize="14"
              fontWeight="bold"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              {region.name}
            </motion.text>
          </g>
        ))}

        {/* Подпись */}
        <motion.text
          x="200"
          y="180"
          textAnchor="middle"
          fill="#666666"
          fontSize="12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
        >
          Логистические маршруты
        </motion.text>
      </motion.svg>
    </div>
  );
};

export default ContactMap;
