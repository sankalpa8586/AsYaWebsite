import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Monitor, Code2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import HeroCarousel from '@/components/HeroCarousel.jsx';

function HomePage() {
  const strengths = [
    {
      icon: Globe,
      number: '01',
      title: 'Take your business online',
      description: 'Give customers a place to browse your services, book appointments or buy products outside business hours.'
    },
    {
      icon: Monitor,
      number: '02',
      title: 'Improve your website',
      description: 'Speed up slow pages, simplify navigation and make checkout easier on phones.'
    },
    {
      icon: Code2,
      number: '03',
      title: 'Build custom software',
      description: 'Replace scattered spreadsheets with a shared workspace for orders, inventory and customer requests.'
    }
  ];

  const carouselImages = [
    {
      src: '/images/store.jpg',
      alt: 'Online plant store on a laptop and phone'
    },
    {
      src: '/images/dashboard.jpg',
      alt: 'Business dashboard with sales charts'
    },
    {
      src: '/images/dociqo.jpg',
      alt: 'Dociqo digital vault concept with secure document folders'
    }
  ];

  return (
    <>
      <Helmet>
        <title>ASYA Solutions | Business websites and custom software</title>
        <meta name="description" content="ASYA Solutions builds business websites, online stores and custom software. Explore Dociqo, our digital vault for personal and family documents." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="relative min-h-[90dvh] flex items-center justify-center bg-gradient-to-br from-background via-background to-muted overflow-hidden pt-20 pb-12">
            {/* Background Gradients */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--primary)/0.1),transparent_50%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,hsl(var(--secondary)/0.08),transparent_50%)]" />

            {/* Logo Watermark */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 opacity-10">
              <img
                src="/images/logo/AsYa_logo3.png"
                alt=""
                className="w-[80%] max-w-4xl object-contain"
              />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl mx-auto text-center"
              >

                <h1
                  className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-balance"
                  style={{ letterSpacing: '-0.02em' }}
                >
                  Websites and software built for your business
                </h1>

                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-2xl mx-auto">
                  ASYA Solutions helps you launch your first website, improve an existing one or build a digital product around the way your team works.
                </p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <Button asChild size="lg" className="text-base transition-all duration-200 active:scale-[0.98]">
                    <Link to="/portfolio">
                      Explore our work
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </motion.div>
              </motion.div>
            </div>
          </section>

          {/* Featured Carousel Section */}
          <section className="py-12 md:py-16 bg-background relative z-20 -mt-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <HeroCarousel images={carouselImages} />
                <p className="mt-6 text-center text-muted-foreground">
                  In development ·{' '}
                  <Link to="/portfolio" className="font-medium text-primary underline underline-offset-4">
                    Meet Dociqo, our digital vault for family documents
                  </Link>
                </p>
              </motion.div>
            </div>
          </section>

          <section className="py-20 md:py-24 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto text-center mb-16">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4" style={{ letterSpacing: '-0.01em' }}>
                  How we help
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Start with the task you want to make easier for your customers or your team.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {strengths.map((strength, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative"
                  >
                    <div className="absolute -left-4 top-0 text-6xl font-bold text-primary/10">
                      {strength.number}
                    </div>
                    <div className="relative pl-8">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <strength.icon className="h-6 w-6 text-primary" />
                        </div>
                        <h3 className="text-lg font-semibold">{strength.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {strength.description}
                      </p>
                    </div>
                  </motion.div>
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

export default HomePage;
