import React from 'react';
import { motion } from 'framer-motion';

function PortfolioCard({ image, title, description, featured = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`group relative overflow-hidden rounded-2xl bg-card shadow-lg hover:shadow-xl transition-all duration-300 ${
        featured ? 'md:col-span-2' : ''
      }`}
    >
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

      </div>

      <div className="p-6 text-card-foreground">
        <h3 className="text-xl font-semibold mb-2" style={{ letterSpacing: '-0.01em' }}>
          {title}
        </h3>
        {description && (
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default PortfolioCard;
