import React from "react";
import { motion } from "framer-motion";
import { Heart, Video, Sparkles } from "lucide-react";

export default function WhatWeDoSection() {
  const steps = [
    {
      number: "01",
      title: "NOMINATE",
      description: "Share someone's story with us. It can be a friend, family member, stranger, or even yourself. Anonymous submissions welcome.",
      color: "border-cyan-400",
      bgColor: "bg-cyan-50"
    },
    {
      number: "02",
      title: "WE CREATE",
      description: "Our team crafts a personalized video or heartfelt card tailored to their story, filled with warmth and encouragement.",
      color: "border-pink-400",
      bgColor: "bg-pink-50"
    },
    {
      number: "03",
      title: "THEY SMILE",
      description: "We deliver your message of hope. They receive a powerful reminder that they matter and they're not alone.",
      color: "border-purple-400",
      bgColor: "bg-purple-50"
    }
  ];

  return (
    <div className="py-24" style={{ backgroundColor: '#f8f9fa' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 uppercase tracking-tight" style={{ color: '#1a2332' }}>
            HOW IT WORKS
          </h2>
          <p className="text-xl text-gray-600 font-light">
            Three simple steps to spread hope
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`${step.bgColor} border-l-4 ${step.color} p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow`}
            >
              <div className="text-6xl font-bold mb-4" style={{ color: '#00d4ff' }}>
                {step.number}
              </div>
              <h3 className="text-2xl font-bold mb-4 uppercase tracking-wide" style={{ color: '#1a2332' }}>
                {step.title}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Why It Matters Section */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="bg-white rounded-xl shadow-2xl p-12 mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase" style={{ color: '#1a2332' }}>
              WHY IT MATTERS
            </h2>
            <p className="text-gray-600 text-lg">
              The science and impact behind every smile
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg" style={{ backgroundColor: '#00d4ff' }}>
                <Heart className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: '#1a2332' }}>
                Real Human Connection
              </h3>
              <p className="text-gray-600 leading-relaxed">
                In an age of digital disconnection, we're bringing back genuine human warmth and empathy.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg" style={{ backgroundColor: '#ec4899' }}>
                <Video className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: '#1a2332' }}>
                Youth Led Impact
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Led by the next generation who understand the importance of mental health and connection.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg" style={{ backgroundColor: '#a855f7' }}>
                <Sparkles className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: '#1a2332' }}>
                Scientifically Proven
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Smiles trigger dopamine and endorphins, creating a ripple effect of positivity and wellbeing.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Who We Help */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl shadow-2xl p-12 text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 uppercase">
              FOR ANYONE WHO NEEDS IT
            </h2>
            <p className="text-xl mb-8 leading-relaxed max-w-4xl mx-auto">
              Celebrating and motivating <span className="font-bold">soldiers</span>, <span className="font-bold">teachers</span>, <span className="font-bold">children</span>, <span className="font-bold">parents</span>, or <span className="font-bold">anyone</span> facing life's challenges. Every person deserves to feel valued and seen.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-lg">
              <span className="bg-white/20 px-6 py-3 rounded-full">Always Free</span>
              <span className="bg-white/20 px-6 py-3 rounded-full">Completely Private</span>
              <span className="bg-white/20 px-6 py-3 rounded-full">Youth Led</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}