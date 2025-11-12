import React from "react";
import { motion } from "framer-motion";
import { Heart, Brain, Users, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function About() {
  return (
    <div>
      {/* Hero */}
      <div className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1920&q=80"
            alt="People connecting"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/80 via-blue-800/70 to-slate-900/80"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6"
          >
            our story
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto"
          >
            Bridging the gap in a world where distance keeps growing
          </motion.p>
        </div>
      </div>

      <div className="bg-gradient-to-b from-white to-slate-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-20">
          {/* The Reality */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <Card className="border-none shadow-2xl overflow-hidden">
              <CardContent className="p-12 md:p-16">
                <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-8">
                  The Reality We Face
                </h2>
                <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
                  <p>
                    Everyone thinks we're closer than ever—that technology has knit the world tighter together. But the truth? The distance between humans is only increasing.
                  </p>
                  <p>
                    To fit in, we've become detached from society. It's all about "me, myself, and I." We chase success, tick boxes, and measure our worth by our achievements and life experiences.
                  </p>
                  <p className="text-xl font-semibold text-slate-900">
                    But when that day comes—the day we need someone—who do we call our own?
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* The Power of a Smile */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <div className="inline-block p-3 bg-rose-100 rounded-2xl mb-6">
                <Heart className="w-10 h-10 text-rose-500" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
                The Power of a Smile
              </h2>
              <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
                <p>
                  We're not asking everyone to spread love or empathy—that's a big ask in a world that moves so fast.
                </p>
                <p className="text-2xl font-bold text-rose-600">
                  We're asking for a smile.
                </p>
                <p>
                  The science behind a smile is beautiful. It releases endorphins, reduces stress, and creates genuine human connection. A smile says, "I see you. You matter."
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1519834785169-98be25ec3f84?w=800&q=80"
                alt="Smiling people"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </motion.div>

          {/* The Science */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-12">
              <Brain className="w-14 h-14 text-blue-600 mx-auto mb-6" />
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
                The Science of Smiling
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "Boosts Mood", desc: "Releases dopamine and serotonin" },
                { title: "Reduces Stress", desc: "Lowers cortisol levels naturally" },
                { title: "Contagious Effect", desc: "Mirror neurons make others smile" },
                { title: "Builds Trust", desc: "Perceived as more trustworthy" },
                { title: "Strengthens Immunity", desc: "Boosts immune system function" },
                { title: "Increases Longevity", desc: "Associated with longer life" }
              ].map((fact, index) => (
                <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-bold text-blue-700 mb-3">
                      {fact.title}
                    </h3>
                    <p className="text-slate-600">
                      {fact.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

          {/* What We Do */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <Card className="border-none shadow-2xl bg-gradient-to-br from-blue-600 to-blue-800 text-white overflow-hidden">
              <CardContent className="p-12 md:p-16">
                <Users className="w-14 h-14 mb-6" />
                <h2 className="text-4xl md:text-5xl font-bold mb-8">
                  What We Do
                </h2>
                <div className="space-y-6 text-lg text-blue-50 leading-relaxed mb-8">
                  <p>
                    We create personalized videos for people who need to hear: "You're not alone. We're here for you."
                  </p>
                  <p>
                    Whether it's an army soldier, someone with cancer, a single mom, or a child recovering from injury—we're filling the space between each of us.
                  </p>
                </div>
                <Link to={createPageUrl("Nominate")}>
                  <Button size="lg" className="bg-gradient-to-r from-rose-400 to-pink-500 hover:from-rose-500 hover:to-pink-600 text-white">
                    Start a Nomination
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>

          {/* Youth Movement */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Card className="border-none shadow-2xl">
              <CardContent className="p-12 md:p-16">
                <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
                  A Youth-Led Movement
                </h2>
                <p className="text-xl text-slate-700 mb-8 max-w-3xl mx-auto leading-relaxed">
                  We're using technology and digital media positively to spread love, kindness, and support. Because every single smile is a start to endless happiness.
                </p>
                <p className="text-3xl font-bold text-blue-700">
                  Spreading smiles one by one
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}