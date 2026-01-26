import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, X, ChevronLeft, ChevronRight } from 'lucide-react'
import videos from '../../data/videos.json'
import GradientText from '../ui/GradientText'

const VideoGallery = () => {
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const openVideo = (video, index) => {
    setSelectedVideo(video)
    setCurrentIndex(index)
  }

  const closeVideo = () => {
    setSelectedVideo(null)
  }

  const nextVideo = () => {
    const newIndex = (currentIndex + 1) % videos.length
    setCurrentIndex(newIndex)
    setSelectedVideo(videos[newIndex])
  }

  const prevVideo = () => {
    const newIndex = (currentIndex - 1 + videos.length) % videos.length
    setCurrentIndex(newIndex)
    setSelectedVideo(videos[newIndex])
  }

  return (
    <section className="py-20 bg-dark-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">
            See <GradientText>EZRobot</GradientText> in Action
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Watch our technology powering robots across different platforms and use cases
          </p>
        </motion.div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden bg-dark-surface border border-white/5 cursor-pointer hover:border-primary/30 transition-all"
              onClick={() => openVideo(video, index)}
            >
              {/* Thumbnail */}
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/80 to-transparent" />

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center transform transition-transform group-hover:scale-110 shadow-lg shadow-primary/30">
                    <Play className="text-dark-navy ml-1" size={28} fill="currentColor" />
                  </div>
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-dark-navy/80 text-xs text-white">
                  {video.duration}
                </div>
              </div>

              {/* Video Info */}
              <div className="p-4">
                <h3 className="font-semibold text-white group-hover:text-primary transition-colors mb-1">
                  {video.title}
                </h3>
                <p className="text-sm text-text-secondary line-clamp-2">
                  {video.description}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="px-2 py-1 text-xs rounded-full bg-primary/10 text-primary">
                    {video.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-dark-navy/95 backdrop-blur-sm p-4"
            onClick={closeVideo}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeVideo}
                className="absolute -top-12 right-0 p-2 text-text-secondary hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              {/* Video Player */}
              <div className="aspect-video rounded-2xl overflow-hidden bg-dark-surface">
                {selectedVideo.type === 'youtube' ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${selectedVideo.videoId}?autoplay=1`}
                    title={selectedVideo.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : selectedVideo.type === 'vimeo' ? (
                  <iframe
                    src={`https://player.vimeo.com/video/${selectedVideo.videoId}?autoplay=1`}
                    title={selectedVideo.title}
                    className="w-full h-full"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video
                    src={selectedVideo.videoUrl}
                    controls
                    autoPlay
                    className="w-full h-full"
                  />
                )}
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-4">
                <button
                  onClick={prevVideo}
                  className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors"
                >
                  <ChevronLeft size={20} />
                  <span>Previous</span>
                </button>
                <div className="text-text-secondary">
                  {currentIndex + 1} / {videos.length}
                </div>
                <button
                  onClick={nextVideo}
                  className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight size={20} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default VideoGallery
