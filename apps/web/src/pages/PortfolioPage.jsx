import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import PortfolioCard from '@/components/PortfolioCard.jsx';

function PortfolioPage() {
  const designs = [
    {
      id: 1,
      image: '/images/dociqo.jpg',
      title: 'Dociqo · In development',
      description: 'We’re building a secure digital vault for personal and family documents. Scan and categorize records, find them instantly and get smart reminders before passports or policies expire. Planned safeguards include advanced encryption, biometric authentication and secure cloud backup so you can access your documents when you need them.',
      featured: true
    },
    {
      id: 2,
      image: '/images/store.jpg',
      title: 'Online store concept',
      description: 'A local nursery could let customers browse plants, check availability and place orders from a phone or laptop.'
    },
    {
      id: 3,
      image: '/images/dashboard.jpg',
      title: 'Business dashboard concept',
      description: 'A shared dashboard could help managers compare monthly sales, spot changes in demand and plan inventory.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Portfolio - ASYA Solutions</title>
        <meta name="description" content="Discover Dociqo, a secure family document vault in development, and explore online store and dashboard concepts." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="py-20 md:py-24 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl mx-auto text-center mb-16"
              >
                <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance" style={{ letterSpacing: '-0.02em' }}>
                  Products and concepts
                </h1>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  Meet Dociqo, a product we’re developing, and explore two examples of what we can build for your business.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                {designs.map((design) => (
                  <PortfolioCard
                    key={design.id}
                    image={design.image}
                    title={design.title}
                    description={design.description}
                    featured={design.featured}
                  />
                ))}
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default PortfolioPage;
