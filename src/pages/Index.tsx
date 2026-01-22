import { motion } from "framer-motion";
import { ArrowRight, FlaskConical, Gauge, Lightbulb, CheckCircle2, Award, Target, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/ui/AnimatedSection";
import ServiceCard from "@/components/ServiceCard";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section 
        className="relative pt-32 pb-32 lg:pt-40 lg:pb-40 overflow-hidden min-h-screen"
        style={{
          backgroundImage: 'url(/img1.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Text Shadow Overlay - Only for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/20" />

        {/* Enhanced Background Pattern */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-10 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/2 animate-pulse" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3 animate-pulse" />
          <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] bg-primary/5 rounded-full blur-2xl" />
        </div>

        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8"
            >
              <div className="inline-block">
                <div className="bg-white/15 text-white px-4 py-2 rounded-full text-sm font-semibold border border-white/30 backdrop-blur-sm">
                  ✓ Trusted Since 2022
                </div>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight tracking-tight drop-shadow-lg"
              style={{ color: '#ffffff', textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}
            >
              Professional Laboratory Services
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button size="lg" asChild className="px-8 py-6">
                <a href="mailto:contact@kdtlab.com">
                  Get Started
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild className="px-8 py-6">
                <Link to="/services">
                  Explore Services
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
              Comprehensive Services
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Tailored to Your Needs
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From laboratory analysis to technical consulting, we deliver precision and expertise across all areas.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-10">
            <ServiceCard
              icon={FlaskConical}
              title="Laboratory Services"
              description="Professional scientific analysis and laboratory support aligned with industry standards."
              delay={0}
            />
            <ServiceCard
              icon={Gauge}
              title="Measurement & Control"
              description="Precision measurement solutions and industrial process control for optimal performance."
              delay={0.1}
            />
            <ServiceCard
              icon={Lightbulb}
              title="Technical Consulting"
              description="Expert guidance and strategic consulting to solve complex technical challenges."
              delay={0.2}
            />
          </div>

          <AnimatedSection delay={0.3} className="text-center">
            <Button variant="outline" size="lg" asChild className="px-8 py-6">
              <Link to="/services">
                View Complete Services
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection>
            <div className="bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-8 lg:p-16 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full blur-2xl" />
              </div>
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                  Ready to Get Started?
                </h2>
                <p className="text-primary-foreground/90 mb-8 text-lg max-w-2xl mx-auto">
                  Let's discuss how our services can support your needs.
                </p>
                <Button size="lg" variant="secondary" asChild>
                  <a href="mailto:contact@kdtlab.com">
                    Get in Touch
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </a>
                </Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
        </div>

        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
              Why Choose KDT
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Laboratory Services
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine expertise, precision, and dedication to deliver exceptional results.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              { icon: Award, title: "Industry Certified", description: "Registered and certified services meeting professional standards and requirements." },
              { icon: Target, title: "Precision Focused", description: "Accurate measurements and reliable results aligned with your operational needs." },
              { icon: TrendingUp, title: "Continuous Improvement", description: "Committed to excellence and continuous enhancement of our service delivery." },
              { icon: CheckCircle2, title: "Trusted Partnership", description: "Building long-term relationships based on reliability and professional expertise." }
            ].map((item, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="group flex gap-6 p-6 rounded-2xl bg-gradient-to-br from-card/50 to-card/30 border border-border hover:border-primary/30 transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center shrink-0 group-hover:from-primary/30 group-hover:to-primary/20 transition-all">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2 text-lg">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />
        </div>

        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            {[
              { value: "2022", label: "Founded" },
              { value: "100%", label: "Professional Services" },
              { value: "3+", label: "Core Services" }
            ].map((stat, index) => (
              <AnimatedSection key={index} delay={index * 0.15}>
                <div>
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    className="text-5xl md:text-6xl font-bold text-primary mb-2"
                  >
                    {stat.value}
                  </motion.div>
                  <p className="text-lg text-muted-foreground">{stat.label}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      

      <Footer />
    </div>
  );
};

export default Index;
