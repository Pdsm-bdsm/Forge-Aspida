import React from "react";
import { motion } from "framer-motion";

interface FactionCardProps {
  icon: string;
  name: string;
  description: string;
  perk: string;
  index: number;
}

export function FactionCard({ icon, name, description, perk, index }: FactionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card border border-border rounded-md p-8 flex flex-col items-start text-left transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(201,162,39,0.6)] hover:shadow-[0_0_20px_rgba(201,162,39,0.15)] group"
    >
      <div className="text-4xl mb-4 opacity-80 group-hover:opacity-100 transition-opacity">{icon}</div>
      <h3 className="font-cinzel text-primary text-xl tracking-[0.1em] uppercase mb-3">
        {name}
      </h3>
      <p className="font-serif text-foreground/80 text-sm leading-relaxed mb-6 flex-grow">
        {description}
      </p>
      <div className="bg-destructive text-primary font-mono text-[0.7rem] uppercase px-2 py-1 rounded-sm mt-auto">
        {perk}
      </div>
    </motion.div>
  );
}
