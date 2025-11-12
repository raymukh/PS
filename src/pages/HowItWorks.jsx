import React from "react";
import { motion } from "framer-motion";
import { Heart, FileText, Video, Send, Smile } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function HowItWorks() {
  const steps = [
    {
      icon: Heart,
      title: "Nominate Someone",
      description: "Fill out our simple form with information about the person you want to nominate. You can share as much or as little as you'd like—even stay completely anonymous.",
      color: "from-red-400 to-pink-500"
    },
    {
      icon: FileText,
      title: "Tell Us Their Story",
      description: "Share their background, what they're going through, or why they deserve a smile. We don't need names or personal details—just enough to create something meaningful.",
      color: "from-orange-400 to-yellow-500"
    },
    {
      icon: Video,
      title: "We Create Magic",
      description: "Our youth team works together to create a personalized video or card specifically for them. Every message is heartfelt, authentic, and made with care.",
      color: "from-yellow-400 to-amber-500"
    },
    {
      icon: Send,
      title: "We Deliver It",
      description: "We send the video or card to the email or phone number you provided. They receive a surprise message showing them they're valued, seen, and not forgotten.",
      color: "from-amber-400 to-orange-500"
    },
    {
      icon: Smile,
      title: "Smiles All Around",
      description: "If they want to share their reaction, they can send it back to us. These moments remind everyone watching: you're not alone, and you matter.",
      color: "from-orange-400 to-red-400"
    }
  ];

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Hero */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-16"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
            <Smile className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            How It Works
          </h1>
          <p className="text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Spreading smiles is simple. Here's exactly how we turn your nomination into a moment of joy.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-12 mb-16">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ x: index % 2 === 0 ? -20 : 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="border-none shadow-xl overflow-hidden">
                <CardContent className="p-0">
                  <div className={`flex flex-col md:flex-row ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                    {/* Icon Side */}
                    <div className={`md:w-1/3 bg-gradient-to-br ${step.color} p-8 md:p-12 flex items-center justify-center`}>
                      <div className="text-center">
                        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                          <step.icon className="w-10 h-10 text-orange-600" />
                        </div>
                        <div className="text-6xl font-bold text-white/30">
                          {String(index + 1).padStart(2, '0')}
                        </div>
                      </div>
                    </div>

                    {/* Content Side */}
                    <div className="md:w-2/3 p-8 md:p-12">
                      <h3 className="text-3xl font-bold text-gray-900 mb-4">
                        {step.title}
                      </h3>
                      <p className="text-lg text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Important Notes */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <Card className="border-none shadow-xl bg-gradient-to-br from-blue-50 to-purple-50">
            <CardContent className="p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Important Things to Know
              </h2>
              <ul className="space-y-4 text-lg text-gray-700">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                  <span><strong>Completely Anonymous:</strong> You don't need to share names or personal details. Just tell us their story.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                  <span><strong>For Anyone:</strong> Nominate a friend, family member, neighbor, stranger, or even yourself.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                  <span><strong>Any Situation:</strong> Encouragement, celebration, support, love—we're here for it all.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                  <span><strong>100% Free:</strong> This is a youth-led movement. We don't charge anything—we just want to spread smiles.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                  <span><strong>Personalized & Heartfelt:</strong> Every video is custom-made with care and genuine emotion.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Card className="border-none shadow-2xl bg-gradient-to-r from-orange-500 to-yellow-500 text-white">
            <CardContent className="p-12">
              <h2 className="text-4xl font-bold mb-6">
                Ready to Spread a Smile?
              </h2>
              <p className="text-xl mb-8 text-orange-100">
                It takes just a few minutes to nominate someone. Let's remind them they matter.
              </p>
              <Link to={createPageUrl("Nominate")}>
                <Button size="lg" className="bg-white text-orange-600 hover:bg-orange-50 text-lg px-8 py-6 rounded-full shadow-xl">
                  <Heart className="w-5 h-5 mr-2 fill-orange-600" />
                  Nominate Someone Now
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}