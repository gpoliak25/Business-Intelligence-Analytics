"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { SlideNavigation } from "@/components/slide-navigation"
import {
  SlideHero,
  SlideWhy,
  SlideConflict,
  SlideValueProp,
  SlideCanvas,
  SlideJourney,
  SlideTurningPoint,
  SlideMetrics,
  SlideKPIs,
  SlideDashboard,
  SlideLifecycle,
  SlideClose,
  SlideConclusion,
  SlideCierre,
} from "@/components/slides"

const slideComponents = [
  SlideHero,
  SlideWhy,
  SlideConflict,
  SlideValueProp,
  SlideCanvas,
  SlideJourney,
  SlideTurningPoint,
  SlideMetrics,
  SlideKPIs,
  SlideDashboard,
  SlideLifecycle,
  SlideClose,
  SlideCierre,
  SlideConclusion,
]

export default function PresentationPage() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const CurrentSlideComponent = slideComponents[currentSlide]

  return (
    <main className="min-h-screen bg-background overflow-hidden">
      <SlideNavigation currentSlide={currentSlide} setCurrentSlide={setCurrentSlide} />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="min-h-screen"
        >
          <CurrentSlideComponent />
        </motion.div>
      </AnimatePresence>
    </main>
  )
}
