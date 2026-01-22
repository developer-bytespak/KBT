import { motion } from "framer-motion";

interface StatCardProps {
  label: string;
  value: string;
  delay?: number;
}

const StatCard = ({ label, value, delay = 0 }: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      className="bg-card rounded-xl p-5 border border-border text-center"
    >
      <p className="text-sm text-muted-foreground mb-1">{label}</p>
      <p className="text-lg font-semibold text-foreground">{value}</p>
    </motion.div>
  );
};

export default StatCard;
