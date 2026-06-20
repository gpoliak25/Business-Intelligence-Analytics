"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  ChevronLeft, 
  ChevronRight, 
  Home, 
  Target, 
  Lightbulb, 
  LayoutGrid, 
  Users, 
  TrendingUp, 
  BarChart3, 
  Database, 
  PieChart,
  Heart,
  Menu,
  X
} from "lucide-react"

const slides = [
  { id: 0,  title: "Inicio",                icon: Home },
  { id: 1,  title: "El Porqué",             icon: Heart },
  { id: 2,  title: "El Conflicto",          icon: Target },
  { id: 3,  title: "Propuesta de Valor",    icon: Lightbulb },
  { id: 4,  title: "Business Model Canvas", icon: LayoutGrid },
  { id: 5,  title: "Arco del Cliente",      icon: Users },
  { id: 6,  title: "Punto de Inflexión",    icon: TrendingUp },
  { id: 7,  title: "La Prueba",             icon: BarChart3 },
  { id: 8,  title: "Los 3 KPIs",            icon: Database },
  { id: 9,  title: "Dashboard",             icon: PieChart },
  { id: 10, title: "Ciclo de Vida",         icon: PieChart },
  { id: 11, title: "Cierre Medible",        icon: PieChart },
  { id: 12, title: "Análisis Final",        icon: Target },
  { id: 13, title: "Conclusión",            icon: Heart },
]

export function SlideNavigation({
  currentSlide,
  setCurrentSlide,
}: {
  currentSlide: number
  setCurrentSlide: (slide: number) => void
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const goToNext = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    }
  }, [currentSlide, setCurrentSlide])

  const goToPrev = useCallback(() => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
    }
  }, [currentSlide, setCurrentSlide])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault()
        goToNext()
      } else if (e.key === "ArrowLeft") {
        e.preventDefault()
        goToPrev()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [goToNext, goToPrev])

  return (
    <>
      {/* Top navigation bar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <span className="text-lg sm:text-xl font-serif font-semibold text-primary">HappyPaws</span>
              <span className="hidden sm:inline text-xs text-muted-foreground tracking-widest uppercase">MBA 2026</span>
            </div>

            {/* Desktop slide indicators */}
            <div className="hidden md:flex items-center gap-1">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlide(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    idx === currentSlide
                      ? "bg-primary w-6"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`Ir a ${slide.title}`}
                />
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
              aria-label="Abrir menú"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Slide counter */}
            <div className="hidden md:flex items-center gap-4 text-sm text-muted-foreground">
              <span className="font-mono">
                {String(currentSlide + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-14 left-0 right-0 z-40 bg-background/95 backdrop-blur-md border-b border-border md:hidden"
          >
            <div className="max-h-[60vh] overflow-y-auto p-4">
              <div className="grid grid-cols-2 gap-2">
                {slides.map((slide, idx) => {
                  const Icon = slide.icon
                  return (
                    <button
                      key={slide.id}
                      onClick={() => {
                        setCurrentSlide(idx)
                        setIsMenuOpen(false)
                      }}
                      className={`flex items-center gap-2 p-3 rounded-lg text-left transition-all ${
                        idx === currentSlide
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted hover:bg-muted/80"
                      }`}
                    >
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      <span className="text-xs font-medium truncate">{slide.title}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom navigation */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        className="fixed bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-50"
      >
        <div className="flex items-center gap-2 sm:gap-4 bg-card/90 backdrop-blur-md rounded-full px-4 sm:px-6 py-2 sm:py-3 shadow-lg border border-border">
          <button
            onClick={goToPrev}
            disabled={currentSlide === 0}
            className="p-1.5 sm:p-2 rounded-full hover:bg-muted transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Slide anterior"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-4">
            <span className="font-mono text-sm sm:text-base font-semibold text-primary">
              {String(currentSlide + 1).padStart(2, "0")}
            </span>
            <span className="text-muted-foreground text-sm sm:text-base">/</span>
            <span className="font-mono text-sm sm:text-base text-muted-foreground">
              {String(slides.length).padStart(2, "0")}
            </span>
          </div>

          <button
            onClick={goToNext}
            disabled={currentSlide === slides.length - 1}
            className="p-1.5 sm:p-2 rounded-full hover:bg-muted transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Slide siguiente"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </motion.div>

      {/* Keyboard hint - only on desktop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="fixed bottom-4 sm:bottom-8 right-4 sm:right-8 hidden lg:flex items-center gap-2 text-xs text-muted-foreground"
      >
        <kbd className="px-2 py-1 bg-muted rounded text-[10px] font-mono">←</kbd>
        <kbd className="px-2 py-1 bg-muted rounded text-[10px] font-mono">→</kbd>
        <span>para navegar</span>
      </motion.div>
    </>
  )
}
