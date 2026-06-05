"use client"

import { motion } from "framer-motion"
import { Heart, Target, Users, TrendingUp, Sparkles, ArrowRight, CheckCircle2, Zap, Shield, Star } from "lucide-react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

// Slide 1: Hero
export function SlideHero() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background with gradient and decorative elements */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-gradient-radial" />
      
      {/* Decorative circles */}
      <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 lg:px-8"
      >
        <motion.div variants={itemVariants} className="text-center max-w-5xl mx-auto">
          {/* Badge */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-xs tracking-widest uppercase text-white/80">
              Business Intelligence & Analytics · MBA 2026
            </span>
          </motion.div>
          
          {/* Main title with gradient */}
          <motion.h1 
            variants={itemVariants}
            className="font-serif text-7xl sm:text-8xl md:text-9xl font-bold mb-6"
          >
            <span className="text-gradient">HappyPaws</span>
          </motion.h1>
          
          {/* Decorative line */}
          <motion.div 
            variants={itemVariants}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-primary" />
            <Heart className="w-5 h-5 text-primary animate-pulse" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-primary" />
          </motion.div>
          
          {/* Subtitle */}
          <motion.p 
            variants={itemVariants}
            className="font-serif text-2xl sm:text-3xl md:text-4xl text-white/90 mb-4 italic"
          >
            Del producto a la comunidad
          </motion.p>
          
          <motion.p 
            variants={itemVariants}
            className="text-lg text-white/60 max-w-2xl mx-auto leading-relaxed"
          >
            El modelo de negocio y las métricas que sostienen una historia.
          </motion.p>
        </motion.div>

        {/* Team card */}
        <motion.div 
          variants={itemVariants}
          className="mt-16 glass rounded-2xl px-8 py-6 max-w-3xl"
        >
          <p className="text-xs tracking-widest uppercase text-primary mb-3 text-center">Equipo</p>
          <p className="text-white/90 text-center mb-4">
            Gisela Poliak · Víctor Camacho · Marianela Aparicio · Jhon Villarreal · Cristian Díaz
          </p>
          <div className="pt-4 border-t border-white/10">
            <p className="text-xs text-white/50 text-center">
              Docente: Lic. Verónica Lourdes Tomich · Universidad de Palermo · Junio 2026
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

// Slide 2: Why
export function SlideWhy() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-gradient-radial" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 lg:px-8"
      >
        <motion.div variants={itemVariants} className="max-w-4xl mx-auto text-center">
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur mb-8"
          >
            <Heart className="w-4 h-4 text-white" />
            <span className="text-xs tracking-widest uppercase text-white">El Porqué de la Marca</span>
          </motion.div>
          
          <motion.blockquote 
            variants={itemVariants}
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-12 leading-tight"
          >
            {'"'}La mascota es parte de la familia.{'"'}
          </motion.blockquote>

          <motion.p 
            variants={itemVariants}
            className="text-xl text-white/80 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Toda buena historia empieza con un porqué: no vendemos productos sueltos, 
            ofrecemos cuidado integral en un entorno amigable.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4"
          >
            {[
              { icon: Shield, label: "Cuidado integral" },
              { icon: Heart, label: "Entorno amigable" },
              { icon: Star, label: "Profesional" }
            ].map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + idx * 0.15 }}
                className="flex items-center gap-3 px-6 py-3 bg-white/20 backdrop-blur rounded-full"
              >
                <item.icon className="w-5 h-5 text-white" />
                <span className="text-lg font-medium text-white">{item.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}

// Slide 3: Conflict
export function SlideConflict() {
  const tensions = [
    { icon: "?", title: "Información dispersa", subtitle: "y calidad dispar" },
    { icon: "÷", title: "Servicios separados", subtitle: "estética, salud, juego" },
    { icon: "!", title: "Poca confianza", subtitle: "sin un referente" },
    { icon: "×", title: "Muchas decisiones", subtitle: "en lugares distintos" },
  ]

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-secondary to-navy" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/20 to-transparent" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 lg:px-8 py-20"
      >
        <motion.div variants={itemVariants} className="max-w-6xl mx-auto w-full">
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
          >
            <Target className="w-4 h-4 text-primary" />
            <span className="text-xs tracking-widest uppercase text-white/80">Acto I · El Conflicto</span>
          </motion.div>
          
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white mb-12">
            El protagonista y su necesidad
          </h2>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Protagonist card */}
            <motion.div 
              variants={itemVariants}
              className="glass rounded-3xl p-8 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
              <div className="relative">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-serif text-2xl text-white">Nuestro protagonista</h3>
                </div>
                <p className="text-white/70 mb-6 text-lg leading-relaxed">
                  El dueño de una mascota que quiere darle lo mejor... 
                  y la considera un miembro más de la familia.
                </p>
                <div className="flex items-center gap-3 bg-primary/20 px-5 py-3 rounded-xl">
                  <ArrowRight className="w-5 h-5 text-primary" />
                  <span className="text-primary font-medium">Lo que busca: un único lugar confiable</span>
                </div>
              </div>
            </motion.div>

            {/* Tensions */}
            <motion.div variants={itemVariants}>
              <h3 className="font-serif text-2xl text-white mb-6">
                Su tensión hoy: <span className="text-primary">un mundo fragmentado</span>
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {tensions.map((tension, idx) => (
                  <motion.div
                    key={tension.title}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + idx * 0.1 }}
                    className="glass rounded-2xl p-5 hover:bg-white/15 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/30 flex items-center justify-center mb-3">
                      <span className="text-xl font-bold text-primary">{tension.icon}</span>
                    </div>
                    <p className="font-semibold text-white">{tension.title}</p>
                    <p className="text-sm text-white/60">{tension.subtitle}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

// Slide 4: Value Proposition
export function SlideValueProp() {
  const values = [
    {
      icon: CheckCircle2,
      title: "Productos de calidad",
      description: "Alimentos saludables y accesorios seleccionados.",
      gradient: "from-primary to-warm-dark"
    },
    {
      icon: Zap,
      title: "Servicios completos",
      description: "Estética, salud y entretenimiento bajo un mismo techo.",
      gradient: "from-accent to-sage"
    },
    {
      icon: Heart,
      title: "Entorno amigable",
      description: "Atención profesional y cercana que genera confianza.",
      gradient: "from-secondary to-navy"
    },
  ]

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/30 to-background" />
      <div className="absolute inset-0 bg-gradient-radial" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 lg:px-8 py-20"
      >
        <motion.div variants={itemVariants} className="max-w-6xl mx-auto w-full text-center">
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
          >
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-xs tracking-widest uppercase text-white/80">Acto II · La Propuesta de Valor</span>
          </motion.div>
          
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white mb-4">
            La respuesta de <span className="text-gradient">HappyPaws</span>
          </h2>

          <motion.p 
            variants={itemVariants}
            className="font-serif text-xl sm:text-2xl text-white/60 mb-16 italic"
          >
            {'"'}Un único lugar para el cuidado integral de la mascota.{'"'}
          </motion.p>

          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + idx * 0.15 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl blur-xl"
                  style={{ background: `linear-gradient(135deg, var(--primary), var(--accent))` }} />
                <div className="relative glass rounded-3xl p-8 text-left h-full hover:bg-white/15 transition-all">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${value.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                    <value.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-serif text-xl text-white mb-3">{value.title}</h3>
                  <p className="text-white/60 leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

// Slide 5: Business Model Canvas
function CanvasCell({ title, items, accent, delay }: { title: string; items: string[]; accent: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="rounded-xl p-3 h-full flex flex-col"
      style={{ background: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}
    >
      <div className={`w-6 h-0.5 rounded-full mb-2 ${accent}`} />
      <h4 className="font-semibold text-white text-[11px] mb-2 leading-tight">{title}</h4>
      <ul className="space-y-1 flex-1">
        {items.map((t) => (
          <li key={t} className="text-[10px] text-white/65 flex items-start gap-1 leading-snug">
            <span className="text-primary shrink-0 mt-0.5">·</span>{t}
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export function SlideCanvas() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-gradient-radial" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 lg:px-6 py-12"
      >
        <motion.div variants={itemVariants} className="max-w-7xl mx-auto w-full">

          {/* Header */}
          <div className="text-center mb-5">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-3">
              <Target className="w-4 h-4 text-primary" />
              <span className="text-xs tracking-widest uppercase text-white/80">El Modelo de Negocio</span>
            </motion.div>
            <h2 className="font-serif text-3xl sm:text-4xl text-white">Business Model Canvas</h2>
          </div>

          {/* Main 5-column canvas grid */}
          <div
            className="gap-2"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1.1fr 1fr 1fr',
              gridTemplateRows: '1fr 1fr',
            }}
          >
            {/* Col 1 — Socios Clave (2 rows) */}
            <div style={{ gridColumn: '1', gridRow: '1 / 3' }}>
              <CanvasCell delay={0.05} accent="bg-primary" title="Socios Clave" items={[
                "Veterinarias y proveedores de salud (seguimiento de mascotas)",
                "Tiendas de productos naturales (promociones cruzadas)",
                "Influencers y expertos en mascotas",
                "Proveedores de alimentos, juguetes y accesorios",
              ]} />
            </div>

            {/* Col 2 row 1 — Actividades Clave */}
            <div style={{ gridColumn: '2', gridRow: '1' }}>
              <CanvasCell delay={0.1} accent="bg-accent" title="Actividades Clave" items={[
                "Marketing y promoción (redes, influencers, eventos)",
                "Gestión de la experiencia del cliente",
                "Programas de fidelización",
                "Inventario y entrega de suscripciones",
              ]} />
            </div>

            {/* Col 2 row 2 — Recursos Clave */}
            <div style={{ gridColumn: '2', gridRow: '2' }}>
              <CanvasCell delay={0.15} accent="bg-secondary" title="Recursos Clave" items={[
                "Personal especializado",
                "Infraestructura física y digital (CRM, e-commerce)",
                "Red de proveedores de calidad",
                "Alianzas estratégicas",
                "Marca HappyPaws",
              ]} />
            </div>

            {/* Col 3 — Propuesta de Valor (2 rows, centro) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              style={{
                gridColumn: '3',
                gridRow: '1 / 3',
                background: 'linear-gradient(145deg, var(--primary), #c97a4a, var(--accent))',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                padding: '14px',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div className="w-6 h-0.5 rounded-full bg-white/60 mb-2" />
              <h4 className="font-semibold text-white text-[11px] mb-3 leading-tight">Propuesta de Valor</h4>
              <ul className="space-y-1.5 flex-1">
                {[
                  "Cuidado integral en un solo lugar, entorno amigable y profesional",
                  "Amplia variedad de productos saludables y accesorios personalizados",
                  "Servicios de estética y salud para mascotas",
                  "Asesoramiento especializado del personal",
                  "Membresía HappyPaws Plus: descuentos, servicios y recompensas",
                  "Suscripción mensual de cajas sorpresa personalizadas",
                ].map(t => (
                  <li key={t} className="text-[10px] text-white/85 flex items-start gap-1 leading-snug">
                    <span className="text-white/60 shrink-0 mt-0.5">·</span>{t}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Col 4 row 1 — Relación con Clientes */}
            <div style={{ gridColumn: '4', gridRow: '1' }}>
              <CanvasCell delay={0.25} accent="bg-chart-3" title="Relación con Clientes" items={[
                "Atención personalizada y soporte continuo",
                "Fidelización con HappyPaws Plus",
                "Eventos exclusivos y boletines",
                "Cajas sorpresa para retención",
                "Comunidad y pertenencia",
              ]} />
            </div>

            {/* Col 4 row 2 — Canales */}
            <div style={{ gridColumn: '4', gridRow: '2' }}>
              <CanvasCell delay={0.3} accent="bg-navy" title="Canales" items={[
                "Tiendas físicas (San Telmo y Recoleta)",
                "E-commerce: compra y suscripción online",
                "Redes sociales y marketing digital",
                "Eventos: Días de Adopción y talleres",
              ]} />
            </div>

            {/* Col 5 — Segmento de Clientes (2 rows) */}
            <div style={{ gridColumn: '5', gridRow: '1 / 3' }}>
              <CanvasCell delay={0.35} accent="bg-chart-2" title="Segmento de Clientes" items={[
                "Dueños que buscan calidad y servicios personalizados",
                "Personas interesadas en el bienestar animal",
                "Nuevos dueños que necesitan orientación",
                "Clientes urbanos de CABA (Palermo y Recoleta)",
              ]} />
            </div>
          </div>

          {/* Bottom row — Costos & Ingresos */}
          <div className="grid grid-cols-2 gap-2 mt-2">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="rounded-xl p-3"
              style={{ background: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <h4 className="font-semibold text-white text-[11px] mb-2">Estructura de Costos</h4>
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {["Marketing orgánico y pagado", "Sueldos y capacitación", "Logística e inventario", "Alquiler y mantenimiento", "Plataforma digital"].map(t => (
                  <li key={t} className="text-[10px] text-white/65 flex items-center gap-1">
                    <span className="text-primary">·</span>{t}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="rounded-xl p-3"
              style={{ background: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <h4 className="font-semibold text-white text-[11px] mb-2">Fuente de Ingresos</h4>
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {["Venta de productos", "Servicios de estética y salud", "Membresía HappyPaws Plus", "Suscripción cajas sorpresa", "Eventos y colaboraciones"].map(t => (
                  <li key={t} className="text-[10px] text-white/65 flex items-center gap-1">
                    <span className="text-primary">·</span>{t}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

        </motion.div>
      </motion.div>
    </div>
  )
}

// Slide 6: Customer Journey
export function SlideJourney() {
  const stages = [
    { stage: "Descubrimiento", desc: "Redes, boca a boca, eventos" },
    { stage: "Consideración", desc: "Visita tienda, web, reseñas" },
    { stage: "Primera compra", desc: "Asesoría, experiencia wow" },
    { stage: "Recompra", desc: "Calidad, membresía, puntos" },
    { stage: "Promotor", desc: "Comunidad, referidos" },
  ]

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-gradient-radial" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 lg:px-8 py-20"
      >
        <motion.div variants={itemVariants} className="max-w-6xl mx-auto w-full">
          <div className="text-center mb-12">
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur mb-4"
            >
              <Users className="w-4 h-4 text-white" />
              <span className="text-xs tracking-widest uppercase text-white">El Arco del Cliente</span>
            </motion.div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white">Customer Journey</h2>
          </div>

          <div className="relative">
            {/* Connection line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/20 -translate-y-1/2 hidden md:block" />
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {stages.map((item, idx) => (
                <motion.div
                  key={item.stage}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + idx * 0.12 }}
                  className="relative"
                >
                  <div className="bg-white/20 backdrop-blur rounded-2xl p-6 text-center hover:bg-white/30 transition-colors h-full">
                    <div className="w-12 h-12 rounded-full bg-white text-accent font-bold text-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                      {idx + 1}
                    </div>
                    <h4 className="font-semibold text-white mb-2">{item.stage}</h4>
                    <p className="text-sm text-white/70">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div 
            variants={itemVariants}
            className="mt-12 text-center"
          >
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              De desconocido a promotor: cada etapa refuerza la relación y el vínculo emocional.
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}

// Slide 7: Turning Point
export function SlideTurningPoint() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/20 to-background" />
      <div className="absolute inset-0 bg-gradient-radial" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 lg:px-8"
      >
        <motion.div variants={itemVariants} className="max-w-5xl mx-auto text-center">
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          >
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-xs tracking-widest uppercase text-white/80">Punto de Inflexión</span>
          </motion.div>
          
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white mb-12">
            De la transacción a la <span className="text-gradient">relación</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <motion.div 
              variants={itemVariants}
              className="glass rounded-3xl p-8 text-left"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                <span className="text-2xl">🛒</span>
              </div>
              <h3 className="font-serif text-2xl text-white/50 mb-3 line-through">Antes</h3>
              <p className="text-white/40 text-lg">
                Vender un producto y esperar que el cliente vuelva.
              </p>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="relative overflow-hidden rounded-3xl p-8 text-left"
              style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))' }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl" />
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-serif text-2xl text-white mb-3">Ahora</h3>
                <p className="text-white/90 text-lg">
                  Crear un vínculo continuo basado en confianza, comunidad y valor compartido.
                </p>
              </div>
            </motion.div>
          </div>

          <motion.p 
            variants={itemVariants}
            className="text-xl text-white/60 max-w-2xl mx-auto"
          >
            HappyPaws no vende productos: construye relaciones duraderas.
          </motion.p>
        </motion.div>
      </motion.div>
    </div>
  )
}

// Slide 8: Metrics
export function SlideMetrics() {
  const metrics = [
    { value: "51%", label: "Tasa de recompra", sublabel: "clientes que vuelven" },
    { value: "$45", label: "Ticket promedio", sublabel: "USD por visita" },
    { value: "4.8", label: "Satisfacción", sublabel: "de 5 estrellas" },
    { value: "28%", label: "Referidos", sublabel: "nuevos clientes" },
  ]

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-secondary to-navy" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 lg:px-8 py-20"
      >
        <motion.div variants={itemVariants} className="max-w-6xl mx-auto w-full">
          <div className="text-center mb-12">
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4"
            >
              <TrendingUp className="w-4 h-4 text-accent" />
              <span className="text-xs tracking-widest uppercase text-white/80">Acto III · La Prueba</span>
            </motion.div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white">
              Los números que <span className="text-gradient">respaldan</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {metrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + idx * 0.1 }}
                className="glass rounded-3xl p-6 text-center hover:bg-white/15 transition-colors"
              >
                <div className="text-5xl md:text-6xl font-bold text-gradient mb-2">
                  {metric.value}
                </div>
                <p className="text-white font-medium mb-1">{metric.label}</p>
                <p className="text-sm text-white/50">{metric.sublabel}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            variants={itemVariants}
            className="mt-12 text-center"
          >
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Métricas reales que demuestran la fuerza del modelo de negocio.
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}

// Slide 9: KPIs
export function SlideKPIs() {
  const kpis = [
    { 
      name: "CAC", 
      fullName: "Costo de Adquisición", 
      value: "$12", 
      description: "Por cada nuevo cliente",
      icon: Target,
      color: "from-primary to-warm-dark"
    },
    { 
      name: "CRR", 
      fullName: "Customer Retention Rate", 
      value: "78%", 
      description: "Clientes que permanecen",
      icon: Users,
      color: "from-accent to-sage"
    },
    { 
      name: "MRR", 
      fullName: "Monthly Recurring Revenue", 
      value: "$8.5K", 
      description: "Ingresos mensuales recurrentes",
      icon: TrendingUp,
      color: "from-secondary to-navy"
    },
  ]

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background to-secondary/20" />
      <div className="absolute inset-0 bg-gradient-radial" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 lg:px-8 py-20"
      >
        <motion.div variants={itemVariants} className="max-w-5xl mx-auto w-full">
          <div className="text-center mb-12">
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4"
            >
              <Target className="w-4 h-4 text-primary" />
              <span className="text-xs tracking-widest uppercase text-white/80">Los 3 KPIs Estratégicos</span>
            </motion.div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white">
              Métricas que <span className="text-gradient">importan</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {kpis.map((kpi, idx) => (
              <motion.div
                key={kpi.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + idx * 0.15 }}
                className="glass rounded-3xl p-8 text-center hover:bg-white/15 transition-all group"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${kpi.color} flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  <kpi.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-5xl font-bold text-white mb-2">{kpi.value}</div>
                <div className="text-2xl font-serif text-primary mb-1">{kpi.name}</div>
                <p className="text-sm text-white/70 mb-2">{kpi.fullName}</p>
                <p className="text-xs text-white/50">{kpi.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

// Slide 10: Customer Lifecycle
export function SlideLifecycle() {
  const phases = [
    { phase: "Adquisición", value: "30%", desc: "del esfuerzo inicial" },
    { phase: "Activación", value: "20%", desc: "primera experiencia wow" },
    { phase: "Retención", value: "35%", desc: "el corazón del modelo" },
    { phase: "Referencia", value: "15%", desc: "crecimiento orgánico" },
  ]

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-gradient-radial" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 lg:px-8 py-20"
      >
        <motion.div variants={itemVariants} className="max-w-5xl mx-auto w-full">
          <div className="text-center mb-12">
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur mb-4"
            >
              <Users className="w-4 h-4 text-white" />
              <span className="text-xs tracking-widest uppercase text-white">Ciclo de Vida del Cliente</span>
            </motion.div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white">
              Dónde invertimos energía
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {phases.map((item, idx) => (
              <motion.div
                key={item.phase}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + idx * 0.1 }}
                className="bg-white/20 backdrop-blur rounded-3xl p-6 text-center hover:bg-white/30 transition-colors"
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {item.value}
                </div>
                <p className="text-lg font-semibold text-white mb-1">{item.phase}</p>
                <p className="text-sm text-white/70">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            variants={itemVariants}
            className="mt-12 bg-white/10 backdrop-blur rounded-2xl p-6 text-center"
          >
            <p className="text-xl text-white">
              <span className="font-bold">Retención = 35%</span> del foco porque un cliente fiel vale 5x más que uno nuevo.
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}

// Slide 11: 51% Close
export function SlideClose() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/10 to-background" />
      <div className="absolute inset-0 bg-gradient-radial" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 lg:px-8"
      >
        <motion.div variants={itemVariants} className="max-w-4xl mx-auto text-center">
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          >
            <TrendingUp className="w-4 h-4 text-accent" />
            <span className="text-xs tracking-widest uppercase text-white/80">El Cierre Medible</span>
          </motion.div>
          
          <motion.div 
            variants={itemVariants}
            className="mb-8"
          >
            <span className="text-9xl md:text-[12rem] font-bold text-gradient">51%</span>
          </motion.div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white mb-6">
            de nuestros clientes vuelven
          </h2>

          <motion.p 
            variants={itemVariants}
            className="text-xl text-white/60 max-w-2xl mx-auto mb-12"
          >
            Más de la mitad eligen regresar. No es casualidad: 
            es el resultado de un modelo centrado en la relación.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full"
            style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))' }}
          >
            <CheckCircle2 className="w-6 h-6 text-white" />
            <span className="text-lg font-medium text-white">La prueba de que el modelo funciona</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}

// Slide 12: Conclusion
export function SlideConclusion() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-gradient-radial" />
      <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 lg:px-8"
      >
        <motion.div variants={itemVariants} className="text-center max-w-4xl mx-auto">
          <motion.div 
            variants={itemVariants}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-primary" />
            <Heart className="w-6 h-6 text-primary" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-primary" />
          </motion.div>
          
          <motion.h1 
            variants={itemVariants}
            className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold mb-6"
          >
            <span className="text-gradient">Gracias</span>
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="font-serif text-2xl sm:text-3xl text-white/80 mb-4 italic"
          >
            HappyPaws: del producto a la comunidad
          </motion.p>

          <motion.p 
            variants={itemVariants}
            className="text-lg text-white/50 max-w-xl mx-auto mb-12"
          >
            Un modelo de negocio que transforma transacciones en relaciones duraderas.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="glass rounded-2xl px-8 py-6 inline-block"
          >
            <p className="text-sm text-white/70 mb-2">Equipo</p>
            <p className="text-white mb-4">
              Gisela · Víctor · Marianela · Jhon · Cristian
            </p>
            <p className="text-xs text-white/50">
              Universidad de Palermo · MBA 2026
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
