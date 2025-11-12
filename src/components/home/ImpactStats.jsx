import React from "react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { Users, Heart, MapPin } from "lucide-react";

export default function ImpactStats() {
  const { data: stats } = useQuery({
    queryKey: ['impactStats'],
    queryFn: async () => {
      const allStats = await base44.entities.ImpactStats.list('-created_date', 1);
      if (allStats && allStats.length > 0) {
        return allStats[0];
      }
      return {
        people_impacted: 0,
        smiles_shared: 0,
        states_reached: 0,
      };
    },
    initialData: {
      people_impacted: 0,
      smiles_shared: 0,
      states_reached: 0,
    }
  });

  const statsData = [
    {
      icon: Users,
      value: stats.people_impacted || 0,
      label: "PEOPLE IMPACTED",
      color: "#00d4ff"
    },
    {
      icon: Heart,
      value: stats.smiles_shared || 0,
      label: "SMILES SHARED",
      color: "#ec4899"
    },
    {
      icon: MapPin,
      value: stats.states_reached || 0,
      label: "STATES REACHED",
      color: "#a855f7"
    }
  ];

  return (
    <div className="py-24" style={{ backgroundColor: '#1a2332' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 uppercase">
            OUR IMPACT
          </h2>
          <p className="text-gray-300 text-xl">
            Growing every single day, one smile at a time
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {statsData.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-8 text-center border border-white/10 hover:bg-white/10 transition-all"
            >
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
                style={{ backgroundColor: stat.color }}
              >
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-6xl md:text-7xl font-bold mb-4" style={{ color: stat.color }}>
                {stat.value}
              </div>
              <div className="text-lg text-white font-semibold uppercase tracking-wide">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}