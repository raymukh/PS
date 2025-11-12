import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
          alt="Beautiful sunset sky"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight uppercase tracking-tight">
            <div className="text-white mb-2">EVERY SMILE</div>
            <div className="text-white mb-2">CREATES A</div>
            <div style={{ color: '#00d4ff' }}>RIPPLE</div>
          </h1>

          <p className="text-white text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed font-light">
            You don't need to change the world. Just brighten someone's day.<br />
            That's where it begins.
          </p>

          <Link to={createPageUrl("Nominate")}>
            <Button 
              size="lg" 
              className="text-white text-lg font-bold px-16 py-8 rounded-sm hover:opacity-90 transition-opacity uppercase tracking-wide shadow-2xl"
              style={{ backgroundColor: '#00d4ff' }}
            >
              START SPREADING SMILES
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}