import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
}

const ServiceCard = ({ icon: Icon, title, description, delay = 0 }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group relative h-full"
    >
      {/* Card Background */}
      <div className="relative h-full bg-gradient-to-br from-card via-card to-card/80 rounded-2xl p-8 border border-border overflow-hidden transition-all duration-500 group-hover:shadow-lg group-hover:border-primary/30">
        {/* Animated Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-accent/0 group-hover:from-primary/5 group-hover:via-transparent group-hover:to-accent/5 transition-all duration-500" />
        
        {/* Decorative Top Element */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-accent/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:from-primary/20 group-hover:to-accent/10 transition-all duration-500" />

        <div className="relative z-10">
          {/* Icon Container */}
          <div className="mb-6 inline-block">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
              className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/25 to-primary/10 flex items-center justify-center group-hover:from-primary/35 group-hover:to-primary/15 transition-all duration-300 shadow-sm group-hover:shadow-md"
            >
              <Icon className="w-8 h-8 text-primary" />
            </motion.div>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-foreground mb-3 leading-tight group-hover:text-primary transition-colors duration-300">
            {title}
          </h3>

          {/* Description */}
          <p className="text-muted-foreground text-base leading-relaxed mb-6">
            {description}
          </p>

          {/* Learn More Link */}
          <div className="flex items-center gap-2 text-primary font-semibold text-sm opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            <span>Explore More</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>

        {/* Bottom Gradient Line */}
        <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-primary via-accent to-primary group-hover:w-full transition-all duration-700" />

        {/* Border Glow on Hover */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 via-transparent to-accent/0 opacity-0 group-hover:opacity-20 pointer-events-none transition-opacity duration-500" />
      </div>
    </motion.div>
  );
};

export default ServiceCard;
