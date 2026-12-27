import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Globe, Code2 } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ServiceCard from '@/components/ServiceCard.jsx';

function ServicesPage() {
  const services = [
    {
      icon: Globe,
      title: 'New websites and redesigns',
      description: 'We build your first online storefront or improve the site you already have. We focus on what visitors come to do, from finding your opening hours to completing a purchase.',
      benefits: [
        'Mobile-friendly business websites',
        'Online stores and payments',
        'Appointment booking and inquiry forms',
        'Faster page loads and clearer navigation',
        'Search engine optimization',
      ]
    },
    {
      icon: Code2,
      title: 'Custom software and digital products',
      description: 'We work with your team to map out a process, test a prototype and build an application that fits your business.',
      benefits: [
        'Product prototypes and user testing',
        'Web and mobile applications',
        'Customer portals and team dashboards',
        'Automated reports and notifications',
        'Integrations with your existing tools',
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Services - ASYA Solutions</title>
        <meta name="description" content="Launch or redesign your website, sell online and build custom applications with ASYA Solutions." />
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
                  Our services
                </h1>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  Whether you run a local shop or manage a growing team, we build tools for the work you do every day.
                </p>
              </motion.div>

              <div className="max-w-6xl mx-auto space-y-24">
                {services.map((service, index) => (
                  <ServiceCard
                    key={index}
                    icon={service.icon}
                    title={service.title}
                    description={service.description}
                    benefits={service.benefits}
                    reverse={index % 2 !== 0}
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

export default ServicesPage;
