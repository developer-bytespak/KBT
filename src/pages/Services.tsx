import { motion } from "framer-motion";
import { FlaskConical, Gauge, Lightbulb, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AnimatedSection from "@/components/ui/AnimatedSection";

const services = [
  {
    icon: FlaskConical,
    title: "Professional Scientific & Technical Services",
    description: "General scientific and technical services supporting laboratory and operational requirements. We provide comprehensive support for research facilities, quality assurance programs, and technical operations.",
    naics: "541990",
  },
  {
    icon: Gauge,
    title: "Industrial Measurement & Process Support",
    description: "Services related to instruments and products for measuring, displaying, and controlling industrial process variables. Our expertise includes calibration, validation, and process optimization.",
    naics: "334513",
  },
  {
    icon: Lightbulb,
    title: "Scientific & Technical Consulting",
    description: "Consulting services supporting scientific analysis, technical operations, and process improvement. We help organizations optimize their workflows and implement best practices.",
    naics: "541690",
  },
];

const naicsCodes = [
  {
    code: "541990",
    title: "All Other Professional, Scientific, and Technical Services",
  },
  {
    code: "334513",
    title: "Instruments and Related Products Manufacturing for Measuring, Displaying, and Controlling Industrial Process Variables",
  },
  {
    code: "541690",
    title: "Other Scientific and Technical Consulting Services",
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Page Header */}
      <section 
        className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-screen"
        style={{
          backgroundImage: 'url(/img2.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Text Shadow Overlay - Only for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/20" />

        {/* Background Pattern */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-10 left-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl -translate-x-1/3 -translate-y-1/2 animate-pulse" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 animate-pulse" />
          <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-primary/5 rounded-full blur-2xl" />
        </div>

        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8"
          >
            <div className="inline-block">
              <div className="bg-white/15 text-white px-4 py-2 rounded-full text-sm font-semibold border border-white/30 backdrop-blur-sm">
                ✓ Specialized Expertise
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight drop-shadow-lg" style={{ color: '#ffffff', textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
              Professional Services
              <span className="block" style={{ color: '#ffffff', textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
                Engineered for Excellence
              </span>
            </h1>
            <p className="text-lg md:text-xl leading-relaxed" style={{ color: '#ffffff', textShadow: '0 2px 6px rgba(0,0,0,0.5)' }}>
              Comprehensive scientific, measurement, and technical consulting services designed to elevate your operational capabilities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-6">
            {services.map((service, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="group relative bg-gradient-to-br from-card to-card/50 rounded-2xl p-8 lg:p-10 border border-border card-hover overflow-hidden">
                  {/* Gradient Background on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative z-10 flex flex-col lg:flex-row lg:items-start gap-8">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center shrink-0 group-hover:from-primary/30 group-hover:to-primary/20 transition-all duration-300 group-hover:scale-110">
                      <service.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-semibold text-foreground mb-3">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground text-base leading-relaxed mb-5">
                        {service.description}
                      </p>
                      <div className="inline-flex items-center gap-2 text-sm text-primary bg-primary/10 px-4 py-2 rounded-full border border-primary/20 font-semibold">
                        <FileText className="w-4 h-4" />
                        NAICS: {service.naics}
                      </div>
                    </div>
                  </div>
                  
                  {/* Bottom Accent Line */}
                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-500" />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* NAICS Codes */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
              Industry Classification
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                NAICS Codes & Standards
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our services align with North American Industry Classification standards.
            </p>
          </AnimatedSection>

          <div className="max-w-3xl mx-auto space-y-5">
            {naicsCodes.map((item, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="group bg-gradient-to-r from-card to-card/50 rounded-xl p-6 border border-border card-hover relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10 flex items-start gap-5">
                    <div className="bg-gradient-to-br from-primary/20 to-primary/10 text-primary text-sm font-bold px-4 py-2 rounded-lg shrink-0 group-hover:from-primary/30 group-hover:to-primary/20 transition-all">
                      {item.code}
                    </div>
                    <p className="text-muted-foreground text-base leading-relaxed pt-1">
                      {item.title}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection>
            <div className="bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-10 lg:p-20 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full blur-2xl" />
              </div>
              <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6 leading-tight">
                  Ready to Elevate Your Capabilities?
                </h2>
                <p className="text-primary-foreground/90 mb-10 max-w-2xl mx-auto text-lg">
                  Discuss how our specialized services can support your scientific and technical requirements.
                </p>
                <Button size="lg" variant="secondary" asChild className="px-8 py-6">
                  <a href="mailto:contact@kdtlab.com">
                    Get in Touch
                  </a>
                </Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
