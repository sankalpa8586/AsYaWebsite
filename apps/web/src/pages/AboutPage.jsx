import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Target, Users, Award, Lightbulb } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Simplicity',
      description: 'We design around everyday tasks so customers can find what they need without extra steps.'
    },
    {
      icon: Users,
      title: 'Client-focused',
      description: 'We ask your team to walk us through the work before we recommend a solution.'
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'We test key tasks on different screen sizes, from filling out a form to placing an order.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We build prototypes to test new ideas with the people who will use them.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>About - ASYA Solutions</title>
        <meta name="description" content="Learn how ASYA Solutions works with businesses to design websites, develop software and build digital products." />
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
                  About ASYA Solutions
                </h1>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  We help businesses serve customers online and make everyday work easier.
                </p>
              </motion.div>

              <div className="max-w-4xl mx-auto space-y-12">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="prose prose-lg max-w-none"
                >
                  <h2 className="text-2xl md:text-3xl font-semibold mb-4" style={{ letterSpacing: '-0.01em' }}>
                    What we build
                  </h2>
                  <p className="text-base text-muted-foreground leading-relaxed mb-6">
                    For a business that takes bookings by phone, moving online might start with a simple calendar. For a retailer with an existing website, it might mean making checkout easier on a small screen.
                  </p>
                  <p className="text-base text-muted-foreground leading-relaxed mb-6">
                    We start by understanding where customers get stuck and where your team spends time on repetitive tasks. Then we decide together which changes would make the biggest difference.
                  </p>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    We also develop our own products. Dociqo grew out of a familiar problem for families — finding an important document when it matters and remembering to renew it on time.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center" style={{ letterSpacing: '-0.01em' }}>
                    Our values
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {values.map((value, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="flex gap-4"
                      >
                        <div className="flex-shrink-0">
                          <div className="p-3 rounded-xl bg-primary/10">
                            <value.icon className="h-6 w-6 text-primary" />
                          </div>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {value.description}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default AboutPage;
