import React from "react";
import { motion } from "framer-motion";
import { Heart, Users, Sparkles, Globe, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function MissionSection() {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* What We Do Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-block px-4 py-2 bg-blue-100 rounded-full mb-6">
              <span className="text-blue-800 font-semibold">What We Do</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6 leading-tight">
              Bringing People Closer Through Connection
            </h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              In a world that's always connected, people are feeling more distant than ever. Project Smile is here to fill that space with hope, kindness, and most importantly—smiles.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Sometimes all we need to hear is "You're not alone." Whether it's an army soldier, someone battling cancer, a single mom, or a child recovering from an injury—we create personalized messages that remind people they matter.
            </p>
            <Link to={createPageUrl("About")}>
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">
                Read Our Full Story
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800"
                alt="People connecting"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-rose-400 to-pink-500 rounded-2xl p-8 shadow-xl max-w-xs">
              <p className="text-white text-lg font-semibold">
                "Every single smile is a start to endless happiness"
              </p>
            </div>
          </motion.div>
        </div>

        {/* Help the Cause CTA */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Card className="border-none shadow-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white overflow-hidden">
            <CardContent className="p-12 md:p-16 relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full translate-y-48 -translate-x-48"></div>
              
              <div className="relative z-10 max-w-3xl">
                <h3 className="text-4xl md:text-5xl font-bold mb-6">
                  Help the Cause
                </h3>
                <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                  Fill out the form, and our team will work with the information to create a heartfelt message. Sometimes all we need to hear is "you're amazing" or "we're proud of you." Nominations can be anonymous—you don't need to share names or personal details.
                </p>
                <Link to={createPageUrl("Nominate")}>
                  <Button size="lg" className="bg-gradient-to-r from-rose-400 to-pink-500 hover:from-rose-500 hover:to-pink-600 text-white text-lg px-8 py-7 rounded-xl shadow-xl font-semibold">
                    Nominate Someone Now
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}