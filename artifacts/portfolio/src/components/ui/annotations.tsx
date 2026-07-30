import React from "react";
import { motion } from "framer-motion";

interface AnnotationProps {
  className?: string;
  delay?: number;
  color?: string;
}

export const UnderlineAnnotation: React.FC<AnnotationProps> = ({ 
  className = "", 
  delay = 0,
  color = "currentColor" 
}) => {
  return (
    <svg 
      className={`absolute pointer-events-none ${className}`} 
      viewBox="0 0 100 20" 
      preserveAspectRatio="none"
      width="100%" 
      height="100%"
    >
      <motion.path
        d="M5,15 Q50,5 95,12"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.8, delay, ease: "easeOut" }}
      />
    </svg>
  );
};

export const CircleAnnotation: React.FC<AnnotationProps> = ({ 
  className = "", 
  delay = 0,
  color = "currentColor" 
}) => {
  return (
    <svg 
      className={`absolute pointer-events-none ${className}`} 
      viewBox="0 0 100 50" 
      preserveAspectRatio="none"
      width="100%" 
      height="100%"
    >
      <motion.path
        d="M50,5 C80,2 95,15 95,25 C95,38 75,45 50,45 C20,45 5,35 5,25 C5,12 25,6 55,6"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 1.2, delay, ease: "easeInOut" }}
      />
    </svg>
  );
};

export const ArrowAnnotation: React.FC<AnnotationProps> = ({ 
  className = "", 
  delay = 0,
  color = "currentColor" 
}) => {
  return (
    <svg 
      className={`absolute pointer-events-none ${className}`} 
      viewBox="0 0 50 50" 
      preserveAspectRatio="none"
    >
      <motion.path
        d="M5,5 Q30,10 40,40"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay, ease: "easeOut" }}
      />
      <motion.path
        d="M30,35 L40,40 L45,30"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3, delay: delay + 0.6, ease: "easeOut" }}
      />
    </svg>
  );
};

export const BracketAnnotation: React.FC<AnnotationProps> = ({ 
  className = "", 
  delay = 0,
  color = "currentColor" 
}) => {
  return (
    <svg 
      className={`absolute pointer-events-none ${className}`} 
      viewBox="0 0 20 100" 
      preserveAspectRatio="none"
      width="100%" 
      height="100%"
    >
      <motion.path
        d="M15,5 Q5,5 5,15 L5,45 Q5,50 0,50 Q5,50 5,55 L5,85 Q5,95 15,95"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay, ease: "easeInOut" }}
      />
    </svg>
  );
};
