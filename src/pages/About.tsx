import { motion } from "framer-motion";
import { CheckCircle2, Shield, Target, Award } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AnimatedSection from "@/components/ui/AnimatedSection";
import StatCard from "@/components/StatCard";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Page Header */}
      <section 
        className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-screen"
        style={{
          backgroundImage: 'url(/img3.jpg)',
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
          <div className="absolute top-10 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/2 animate-pulse" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3 animate-pulse" />
          <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] bg-primary/5 rounded-full blur-2xl" />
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
                ✓ Established 2022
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
              Expertise in
              <span className="block" style={{ color: '#ffffff', textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
                Scientific Excellence
              </span>
            </h1>
            <p className="text-lg md:text-xl leading-relaxed" style={{ color: '#ffffff', textShadow: '0 2px 6px rgba(0,0,0,0.5)' }}>
              A trusted provider of professional scientific and technical services empowering businesses with precision, reliability, and expert knowledge since 2022.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <AnimatedSection>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                Who We Are
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                KDT Laboratory Services LLC is a registered small business providing professional scientific and technical services. Established in 2022, we operate as a corporate entity supporting clients across various industries.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Based in Brentwood, California, we deliver accurate, reliable, and professional services aligned with industry requirements and dedicated to your success.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="bg-gradient-to-br from-card to-card/50 rounded-2xl p-8 border border-border card-hover">
                <h3 className="font-bold text-xl text-foreground mb-8">Our Core Values</h3>
                <ul className="space-y-5">
                  {[
                    { icon: Target, text: "Precision and Accuracy" },
                    { icon: Shield, text: "Trustworthy Partnership" },
                    { icon: Award, text: "Industry Standards" },
                    { icon: CheckCircle2, text: "Scientific Expertise" },
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center shrink-0 mt-1">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-muted-foreground text-base">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Company Facts */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
              Company Details
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Official Registration & Certifications
              </span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 max-w-5xl mx-auto">
            <StatCard label="SAM.gov Registration" value="Active" delay={0} />
            <StatCard label="UEI Number" value="H8YLLRRPY9Y5" delay={0.1} />
            <StatCard label="CAGE Code" value="107G4" delay={0.2} />
            <StatCard label="Location" value="California" delay={0.3} />
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-10 lg:p-16 border border-primary/20 card-hover relative overflow-hidden">
              <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-2xl" />
              </div>
              
              <div className="text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8 leading-tight">
                  Our Mission & Vision
                </h2>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6 italic">
                  "To deliver accurate, reliable, and professional scientific and technical services aligned with industry requirements, empowering our clients to achieve operational excellence and analytical success."
                </p>
                <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mx-auto" />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
