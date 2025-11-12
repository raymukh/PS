import React from "react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { Heart, MapPin, Video } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function SmileWall() {
  const { data: stories, isLoading } = useQuery({
    queryKey: ['smileStories'],
    queryFn: () => base44.entities.SmileStory.filter({ approved: true }, '-created_date'),
    initialData: []
  });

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
            <Heart className="w-10 h-10 text-white fill-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            The Smile Wall
          </h1>
          <p className="text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Real stories from real people who've experienced the power of a smile.
          </p>
        </motion.div>

        {/* Stories Grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array(6).fill(0).map((_, i) => (
              <Card key={i} className="border-none shadow-lg">
                <CardContent className="p-6">
                  <Skeleton className="w-full h-48 mb-4 rounded-lg" />
                  <Skeleton className="h-6 w-32 mb-3" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-3/4" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : stories.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-32 h-32 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-16 h-16 text-orange-400" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Stories Coming Soon!
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              As we send out more personalized messages and collect reactions, this wall will fill up with beautiful stories of connection and hope.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stories.map((story, index) => (
              <motion.div
                key={story.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className={`border-none shadow-lg hover:shadow-xl transition-all duration-300 h-full ${
                  story.is_featured ? 'ring-2 ring-orange-400' : ''
                }`}>
                  <CardContent className="p-6">
                    {story.image_url && (
                      <div className="mb-4 rounded-lg overflow-hidden">
                        <img
                          src={story.image_url}
                          alt="Story"
                          className="w-full h-48 object-cover"
                        />
                      </div>
                    )}
                    
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">
                          {story.nominee_name ? story.nominee_name[0].toUpperCase() : '?'}
                        </span>
                      </div>
                      <div>
                        <div className="font-bold text-gray-900">
                          {story.nominee_name || 'Anonymous'}
                        </div>
                        {story.location && (
                          <div className="flex items-center gap-1 text-sm text-gray-500">
                            <MapPin className="w-3 h-3" />
                            {story.location}
                          </div>
                        )}
                      </div>
                    </div>

                    <p className="text-gray-700 leading-relaxed mb-4">
                      "{story.story_text}"
                    </p>

                    {story.reaction_video_url && (
                      <a
                        href={story.reaction_video_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-medium"
                      >
                        <Video className="w-4 h-4" />
                        Watch Reaction
                      </a>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}