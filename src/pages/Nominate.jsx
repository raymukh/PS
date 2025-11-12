import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";

export default function Nominate() {
  const [formData, setFormData] = useState({
    nominee_name: "",
    nominee_story: "",
    nominee_situation: "",
    message_type: "encouragement",
    contact_email: "",
    contact_phone: "",
    nominator_name: "",
    is_anonymous: true,
    additional_info: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const createNomination = useMutation({
    mutationFn: (data) => base44.entities.Nomination.create(data),
    onSuccess: () => {
      setSubmitted(true);
      setFormData({
        nominee_name: "",
        nominee_story: "",
        nominee_situation: "",
        message_type: "encouragement",
        contact_email: "",
        contact_phone: "",
        nominator_name: "",
        is_anonymous: true,
        additional_info: ""
      });
      setTimeout(() => setSubmitted(false), 5000);
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createNomination.mutate(formData);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: '#1a2332' }}>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center max-w-2xl"
        >
          <div className="w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl" style={{ backgroundColor: '#00d4ff' }}>
            <CheckCircle className="w-16 h-16 text-white" />
          </div>
          <h2 className="text-5xl font-bold text-white mb-6">
            Nomination Received
          </h2>
          <p className="text-xl text-gray-300 max-w-md mx-auto mb-8 leading-relaxed">
            Thank you for spreading smiles. Our team will create a personalized message and send it soon.
          </p>
          <Button
            onClick={() => setSubmitted(false)}
            size="lg"
            className="text-white font-bold px-8 py-6 text-lg hover:opacity-90"
            style={{ backgroundColor: '#00d4ff' }}
          >
            Submit Another Nomination
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <div className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1920&q=80"
            alt="People connecting and smiling together"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight"
          >
            nominate someone today
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-white max-w-3xl mx-auto"
          >
            Share their story, and we'll create a personalized message of hope
          </motion.p>
        </div>
      </div>

      {/* Form Section */}
      <div className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="border-none shadow-2xl">
              <CardContent className="p-8 md:p-12">
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Nominee Info */}
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold pb-3" style={{ color: '#1a2332', borderBottom: '2px solid #00d4ff' }}>
                      About the Nominee
                    </h3>

                    <div className="space-y-2">
                      <Label htmlFor="nominee_name" className="text-base font-semibold" style={{ color: '#1a2332' }}>
                        Name <span className="text-gray-400 font-normal">(optional)</span>
                      </Label>
                      <Input
                        id="nominee_name"
                        placeholder="First name, nickname, or leave blank"
                        value={formData.nominee_name}
                        onChange={(e) => handleChange('nominee_name', e.target.value)}
                        className="h-12 text-base border-gray-300"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="nominee_story" className="text-base font-semibold" style={{ color: '#1a2332' }}>
                        Their Story <span style={{ color: '#00d4ff' }}>*</span>
                      </Label>
                      <Textarea
                        id="nominee_story"
                        required
                        placeholder="Who are they? What makes them special? Why are you nominating them?"
                        value={formData.nominee_story}
                        onChange={(e) => handleChange('nominee_story', e.target.value)}
                        className="min-h-32 text-base border-gray-300"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="nominee_situation" className="text-base font-semibold" style={{ color: '#1a2332' }}>
                        Current Situation <span className="text-gray-400 font-normal">(optional)</span>
                      </Label>
                      <Textarea
                        id="nominee_situation"
                        placeholder="What are they going through? This helps us personalize the message."
                        value={formData.nominee_situation}
                        onChange={(e) => handleChange('nominee_situation', e.target.value)}
                        className="min-h-24 text-base border-gray-300"
                      />
                    </div>
                  </div>

                  {/* Message Type */}
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold pb-3" style={{ color: '#1a2332', borderBottom: '2px solid #00d4ff' }}>
                      Message Details
                    </h3>

                    <div className="space-y-2">
                      <Label htmlFor="message_type" className="text-base font-semibold" style={{ color: '#1a2332' }}>
                        Type of Message
                      </Label>
                      <Select
                        value={formData.message_type}
                        onValueChange={(value) => handleChange('message_type', value)}
                      >
                        <SelectTrigger className="h-12 text-base border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="encouragement">Encouragement & Support</SelectItem>
                          <SelectItem value="celebration">Celebration & Joy</SelectItem>
                          <SelectItem value="support">Emotional Support</SelectItem>
                          <SelectItem value="love">Love & Appreciation</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="additional_info" className="text-base font-semibold" style={{ color: '#1a2332' }}>
                        Additional Information <span className="text-gray-400 font-normal">(optional)</span>
                      </Label>
                      <Textarea
                        id="additional_info"
                        placeholder="Hobbies, favorite colors, special memories—anything to help us personalize"
                        value={formData.additional_info}
                        onChange={(e) => handleChange('additional_info', e.target.value)}
                        className="min-h-24 text-base border-gray-300"
                      />
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold pb-3" style={{ color: '#1a2332', borderBottom: '2px solid #00d4ff' }}>
                      Delivery Information
                    </h3>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="contact_email" className="text-base font-semibold" style={{ color: '#1a2332' }}>
                          Recipient Email <span style={{ color: '#00d4ff' }}>*</span>
                        </Label>
                        <Input
                          id="contact_email"
                          type="email"
                          required
                          placeholder="their.email@example.com"
                          value={formData.contact_email}
                          onChange={(e) => handleChange('contact_email', e.target.value)}
                          className="h-12 text-base border-gray-300"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="contact_phone" className="text-base font-semibold" style={{ color: '#1a2332' }}>
                          Phone <span className="text-gray-400 font-normal">(optional)</span>
                        </Label>
                        <Input
                          id="contact_phone"
                          type="tel"
                          placeholder="(555) 123-4567"
                          value={formData.contact_phone}
                          onChange={(e) => handleChange('contact_phone', e.target.value)}
                          className="h-12 text-base border-gray-300"
                        />
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 p-6 rounded-lg border" style={{ backgroundColor: '#e6f7ff', borderColor: '#00d4ff' }}>
                      <Checkbox
                        id="is_anonymous"
                        checked={formData.is_anonymous}
                        onCheckedChange={(checked) => handleChange('is_anonymous', checked)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <Label htmlFor="is_anonymous" className="cursor-pointer text-base font-semibold" style={{ color: '#1a2332' }}>
                          Keep this nomination anonymous
                        </Label>
                        <p className="text-sm text-gray-600 mt-1">
                          The recipient won't know who nominated them
                        </p>
                      </div>
                    </div>

                    {!formData.is_anonymous && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="space-y-2"
                      >
                        <Label htmlFor="nominator_name" className="text-base font-semibold" style={{ color: '#1a2332' }}>
                          Your Name
                        </Label>
                        <Input
                          id="nominator_name"
                          placeholder="Your name"
                          value={formData.nominator_name}
                          onChange={(e) => handleChange('nominator_name', e.target.value)}
                          className="h-12 text-base border-gray-300"
                        />
                      </motion.div>
                    )}
                  </div>

                  {/* Submit */}
                  <div className="pt-6">
                    <Button
                      type="submit"
                      disabled={createNomination.isPending}
                      className="w-full text-white text-lg py-7 rounded-sm shadow-xl font-bold hover:opacity-90 transition-opacity"
                      style={{ backgroundColor: '#00d4ff' }}
                    >
                      {createNomination.isPending ? (
                        <>Processing...</>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-3" />
                          SUBMIT NOMINATION
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}