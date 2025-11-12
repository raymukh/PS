import React from "react";
import { motion } from "framer-motion";
import { Users, Heart, Video, DollarSign, Share2, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function GetInvolved() {
  const ways = [
    {
      icon: Users,
      title: "Join Our Team",
      description: "We're always looking for passionate youth who want to create personalized videos and spread smiles. No experience necessary—just a big heart!",
      action: "Apply to Join",
      color: "from-orange-400 to-red-500"
    },
    {
      icon: Video,
      title: "Create Videos",
      description: "Help us film, edit, and produce heartfelt messages for people who need them. Use your creativity to bring joy to others.",
      action: "Start Creating",
      color: "from-yellow-400 to-orange-500"
    },
    {
      icon: Share2,
      title: "Spread the Word",
      description: "Share Project Smile on social media, with friends, or in your community. The more people know about us, the more smiles we can spread.",
      action: "Share Now",
      color: "from-amber-400 to-yellow-500"
    },
    {
      icon: Heart,
      title: "Nominate Someone",
      description: "Know someone who needs a smile? Nominate them and watch as we create something special just for them.",
      action: "Nominate",
      color: "from-red-400 to-pink-500"
    },
    {
      icon: DollarSign,
      title: "Support Our Cause",
      description: "Help us reach more people by contributing to our production costs, supplies, and outreach efforts.",
      action: "Donate",
      color: "from-green-400 to-emerald-500"
    },
    {
      icon: Sparkles,
      title: "Partner With Us",
      description: "Organizations, schools, and businesses—let's work together to spread smiles in your community.",
      action: "Contact Us",
      color: "from-purple-400 to-pink-500"
    }
  ];

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-16"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
            <Users className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Get Involved
          </h1>
          <p className="text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            There are so many ways to help us spread smiles. Find the one that speaks to you!
          </p>
        </motion.div>

        {/* Ways to Help */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {ways.map((way, index) => (
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="border-none shadow-xl hover:shadow-2xl transition-all duration-300 h-full group">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className={`w-16 h-16 bg-gradient-to-br ${way.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <way.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {way.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                    {way.description}
                  </p>
                  <Link to={createPageUrl("Contact")}>
                    <Button className={`w-full bg-gradient-to-r ${way.color} hover:opacity-90 text-white`}>
                      {way.action}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
        >
          <Card className="border-none shadow-2xl bg-gradient-to-r from-orange-500 to-yellow-500 text-white">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold mb-6">
                Every Action Matters
              </h2>
              <p className="text-xl mb-8 text-orange-100 max-w-3xl mx-auto">
                Whether you nominate one person, share our mission with a friend, or join our team—every single action creates a ripple effect of kindness.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to={createPageUrl("Nominate")}>
                  <Button size="lg" className="bg-white text-orange-600 hover:bg-orange-50 text-lg px-8 py-6 rounded-full shadow-xl">
                    <Heart className="w-5 h-5 mr-2 fill-orange-600" />
                    Start by Nominating
                  </Button>
                </Link>
                <Link to={createPageUrl("Contact")}>
                  <Button size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-orange-600 text-lg px-8 py-6 rounded-full">
                    Get in Touch
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Community Impact */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <Card className="border-none shadow-xl">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
                Why Your Involvement Matters
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold text-orange-600 mb-3">
                    You're Fighting Loneliness
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Every message we send reminds someone they're not alone. In a world that can feel isolating, your involvement directly combats loneliness.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-orange-600 mb-3">
                    You're Creating Hope
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    For someone going through a tough time, receiving an unexpected message of support can be life-changing. You're giving people hope.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-orange-600 mb-3">
                    You're Building Connection
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    By joining our movement, you're part of a community that values kindness, empathy, and human connection above all else.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-orange-600 mb-3">
                    You're Inspiring Others
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    When people see the impact of Project Smile, they're inspired to spread kindness too. You're starting a chain reaction.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}