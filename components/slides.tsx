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
            {'"'}La mascota es parte de la familia{'"'}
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
            {'"'}Un único lugar para el cuidado integral de la mascota{'"'}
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
const cellStyle = { background: 'rgba(255,255,255,0.10)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '20px', padding: '22px 20px', height: '100%', boxSizing: 'border-box' as const }
const pvStyle = { background: 'linear-gradient(155deg, var(--primary) 0%, #c97a4a 55%, var(--accent) 100%)', border: '1px solid rgba(255,255,255,0.25)', borderRadius: '20px', padding: '22px 20px', height: '100%', boxSizing: 'border-box' as const }

function BMCItems({ items, color = 'var(--primary)' }: { items: string[]; color?: string }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map(t => (
        <li key={t} className="text-xs text-white/75 flex items-start gap-2 leading-snug">
          <span className="shrink-0 mt-px" style={{ color }}>·</span>{t}
        </li>
      ))}
    </ul>
  )
}

export function SlideCanvas() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-gradient-radial" />

      <motion.div variants={containerVariants} initial="hidden" animate="visible"
        className="relative z-10 min-h-screen flex flex-col px-5 lg:px-7 py-8 justify-center"
      >
        <div className="max-w-7xl mx-auto w-full flex flex-col gap-2">

          {/* Header */}
          <div className="text-center mb-1">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-1.5">
              <Target className="w-3.5 h-3.5 text-primary" />
              <span className="text-[10px] tracking-widest uppercase text-white/80">El Modelo de Negocio</span>
            </motion.div>
            <motion.h2 variants={itemVariants} className="font-serif text-3xl text-white">Business Model Canvas</motion.h2>
          </div>

          {/* CSS Grid canvas — 5 cols × 2 rows */}
          <motion.div
            variants={itemVariants}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1.15fr 1fr 1fr',
              gridTemplateRows: '1fr 1fr',
              gap: '14px',
              height: '610px',
            }}
          >
            {/* Socios Clave — col 1, rows 1-2 */}
            <div style={{ ...cellStyle, gridColumn: '1', gridRow: '1 / 3' }}>
              <div className="w-5 h-0.5 rounded-full mb-2 bg-primary" />
              <p className="font-semibold text-white text-base">Socios Clave</p>
              <BMCItems color="var(--primary)" items={[
                "Veterinarias y proveedores de servicios de salud",
                "Tiendas de productos naturales (promociones cruzadas)",
                "Influencers y expertos en mascotas",
                "Proveedores de alimentos, juguetes y accesorios",
              ]} />
            </div>

            {/* Actividades Clave — col 2, row 1 */}
            <div style={{ ...cellStyle, gridColumn: '2', gridRow: '1' }}>
              <div className="w-5 h-0.5 rounded-full mb-2 bg-accent" />
              <p className="font-semibold text-white text-base">Actividades Clave</p>
              <BMCItems color="var(--accent)" items={[
                "Marketing y promoción (redes, influencers, eventos)",
                "Gestión de la experiencia del cliente",
                "Programas de fidelización",
                "Inventario y entrega de suscripciones",
              ]} />
            </div>

            {/* Recursos Clave — col 2, row 2 */}
            <div style={{ ...cellStyle, gridColumn: '2', gridRow: '2' }}>
              <div className="w-5 h-0.5 rounded-full mb-2" style={{ background: '#6b7a99' }} />
              <p className="font-semibold text-white text-base">Recursos Clave</p>
              <BMCItems color="#6b7a99" items={[
                "Personal especializado",
                "Infraestructura física y digital (CRM, e-commerce)",
                "Red de proveedores de alta calidad",
                "Alianzas estratégicas · Marca HappyPaws",
              ]} />
            </div>

            {/* Propuesta de Valor — col 3, rows 1-2 */}
            <div style={{ ...pvStyle, gridColumn: '3', gridRow: '1 / 3', display: 'flex', flexDirection: 'column' }}>
              <div className="w-5 h-0.5 rounded-full mb-2 bg-white/50" />
              <p className="font-semibold text-white text-base mb-2">Propuesta de Valor</p>
              <ul className="flex-1 flex flex-col justify-around">
                {[
                  "Cuidado integral en un solo lugar, entorno amigable y profesional",
                  "Amplia variedad de productos de calidad y accesorios personalizados",
                  "Servicios de estética y salud para mascotas",
                  "Asesoramiento especializado del personal capacitado",
                  "Membresía HappyPaws Plus: descuentos, servicios y recompensas",
                  "Suscripción mensual de cajas sorpresa personalizadas",
                ].map(t => (
                  <li key={t} className="text-xs text-white/90 flex items-start gap-1.5 leading-snug">
                    <span className="text-white/50 shrink-0 mt-px">·</span>{t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Relación con Clientes — col 4, row 1 */}
            <div style={{ ...cellStyle, gridColumn: '4', gridRow: '1' }}>
              <div className="w-5 h-0.5 rounded-full mb-2" style={{ background: 'var(--chart-3)' }} />
              <p className="font-semibold text-white text-base">Relación con Clientes</p>
              <BMCItems color="var(--chart-3)" items={[
                "Atención personalizada y soporte continuo",
                "Fidelización con HappyPaws Plus",
                "Eventos exclusivos y boletines",
                "Cajas sorpresa para retención",
                "Sentido de comunidad y pertenencia",
              ]} />
            </div>

            {/* Canales — col 4, row 2 */}
            <div style={{ ...cellStyle, gridColumn: '4', gridRow: '2' }}>
              <div className="w-5 h-0.5 rounded-full mb-2 bg-navy" />
              <p className="font-semibold text-white text-base">Canales</p>
              <BMCItems color="#3d405b" items={[
                "Tiendas físicas (San Telmo y Recoleta)",
                "E-commerce: compra y suscripción online",
                "Redes sociales y marketing digital",
                "Eventos: Días de Adopción y talleres",
              ]} />
            </div>

            {/* Segmento de Clientes — col 5, rows 1-2 */}
            <div style={{ ...cellStyle, gridColumn: '5', gridRow: '1 / 3' }}>
              <div className="w-5 h-0.5 rounded-full mb-2" style={{ background: 'var(--chart-2)' }} />
              <p className="font-semibold text-white text-base">Segmento de Clientes</p>
              <BMCItems color="var(--chart-2)" items={[
                "Dueños que buscan calidad y servicios personalizados",
                "Personas interesadas en el bienestar animal",
                "Nuevos dueños que necesitan orientación",
                "Clientes urbanos de CABA (Palermo y Recoleta)",
              ]} />
            </div>
          </motion.div>

          {/* Costos & Ingresos */}
          <div className="grid grid-cols-2 gap-2">
            <motion.div variants={itemVariants} style={{ ...cellStyle, height: 'auto' }}>
              <p className="font-semibold text-white text-sm mb-1.5">Estructura de Costos</p>
              <div className="flex flex-wrap gap-x-4 gap-y-0.5">
                {["Marketing orgánico y pagado", "Sueldos y capacitación", "Logística e inventario", "Alquiler y mantenimiento", "Plataforma digital"].map(t => (
                  <span key={t} className="text-[10px] text-white/60 flex items-center gap-1"><span className="text-primary">·</span>{t}</span>
                ))}
              </div>
            </motion.div>
            <motion.div variants={itemVariants} style={{ ...cellStyle, height: 'auto' }}>
              <p className="font-semibold text-white text-sm mb-1.5">Fuente de Ingresos</p>
              <div className="flex flex-wrap gap-x-4 gap-y-0.5">
                {["Venta de productos", "Servicios de estética y salud", "Membresía HappyPaws Plus", "Suscripción cajas sorpresa", "Eventos y colaboraciones"].map(t => (
                  <span key={t} className="text-[10px] text-white/60 flex items-center gap-1"><span className="text-primary">·</span>{t}</span>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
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
      value: "52,3%",
      description: "Clientes que permanecen",
      icon: Users,
      color: "from-accent to-sage"
    },
    {
      name: "MRR",
      fullName: "Monthly Recurring Revenue",
      value: "$117.37K",
      description: "Ingresos mensuales recurrentes",
      icon: TrendingUp,
      color: "from-secondary to-navy"
    },
    {
      name: "TKT Promedio",
      fullName: "Ticket Promedio",
      value: "$94,2",
      description: "Por transacción",
      icon: Star,
      color: "from-chart-3 to-warm"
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
        <motion.div variants={itemVariants} className="max-w-6xl mx-auto w-full">
          <div className="text-center mb-12">
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4"
            >
              <Target className="w-4 h-4 text-primary" />
              <span className="text-xs tracking-widest uppercase text-white/80">Los 4 KPIs Estratégicos</span>
            </motion.div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white">
              Métricas que <span className="text-gradient">importan</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-5">
            {kpis.map((kpi, idx) => (
              <motion.div
                key={kpi.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + idx * 0.15 }}
                className="glass rounded-3xl p-6 text-center hover:bg-white/15 transition-all group"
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

// Slide 10: Dashboard Gerencial
export function SlideDashboard() {
  const monthlyData = [
    { month: 'Sep', value: 20.2 }, { month: 'Oct', value: 17.2 }, { month: 'Nov', value: 21.2 },
    { month: 'Dic', value: 20.2 }, { month: 'Ene', value: 18.1 }, { month: 'Feb', value: 20.4 },
    { month: 'Mar', value: 17.8 }, { month: 'Abr', value: 16.6 }, { month: 'May', value: 18.4 },
    { month: 'Jun', value: 19.0 }, { month: 'Jul', value: 19.4 }, { month: 'Ago', value: 17.6 },
  ]
  const categories = [
    { name: 'Alimento',   value: 114, pct: 100, color: '#7c3aed' },
    { name: 'Higiene',    value: 58,  pct: 51,  color: '#e07a5f' },
    { name: 'Recreación', value: 33,  pct: 29,  color: '#81b29a' },
    { name: 'Mobiliario', value: 21,  pct: 18,  color: '#3d405b' },
  ]
  const canales = [
    { sucursal: 'San Telmo', b: 35, r: 12, ref: 10, v: 20 },
    { sucursal: 'Online',    b: 30, r: 14, ref: 12, v: 22 },
    { sucursal: 'Recoleta',  b: 28, r: 10, ref:  8, v: 18 },
  ]
  const boxStyle = { background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.13)', borderRadius: '14px', padding: '14px 16px' }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-gradient-radial" />

      <motion.div variants={containerVariants} initial="hidden" animate="visible"
        className="relative z-10 min-h-screen flex flex-col px-5 lg:px-8 py-5 justify-center"
      >
        <div className="max-w-7xl mx-auto w-full flex flex-col gap-3">

          {/* Header */}
          <motion.div variants={itemVariants} className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-2">
              <TrendingUp className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs tracking-widest uppercase text-white/80">Dashboard Gerencial</span>
            </div>
            <h2 className="font-serif text-4xl text-white leading-tight">HappyPaws · Dashboard de Clientes y Ventas</h2>
            <p className="text-white/50 text-base mt-1">Modelo de suscripción, fidelización y ventas por categoría</p>
          </motion.div>

          {/* KPI strip */}
          <motion.div variants={itemVariants} className="grid grid-cols-6 gap-2">
            {[
              { label: 'MRR Activo',       value: '51,2%',    sub: '1229 de 2402 clientes', accent: '#22c55e' },
              { label: 'Tasa de Recompra', value: '46,6%',    sub: 'Recompra por producto',  accent: '#6366f1' },
              { label: 'Ventas Totales',   value: '$226K',    sub: '2400 transacciones',      accent: '#22c55e' },
              { label: 'Ingreso Promedio', value: '$94,2',    sub: 'Por transacción',         accent: '#e07a5f' },
              { label: 'Categoría Líder',  value: 'Alimento', sub: '50,6% de las ventas',    accent: '#22c55e' },
              { label: 'CRR Promedio',     value: '52,3%',    sub: 'Retención mensual',       accent: '#c9a227' },
            ].map(k => (
              <div key={k.label} style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '10px', borderTop: `3px solid ${k.accent}`, border: `1px solid ${k.accent}33`, borderTopColor: k.accent, padding: '10px 12px' }}>
                <p className="text-[8px] text-white/45 uppercase tracking-wide mb-1">{k.label}</p>
                <p className="text-base font-bold text-white leading-none">{k.value}</p>
                <p className="text-[8px] text-white/35 mt-1">{k.sub}</p>
              </div>
            ))}
          </motion.div>

          {/* Middle row: 3 panels */}
          <div className="grid grid-cols-3 gap-3">

            {/* Ventas por Sucursal */}
            <motion.div variants={itemVariants} style={boxStyle}>
              <p className="text-base font-semibold text-white mb-2">Ventas por Sucursal y Canal</p>
              <div className="flex flex-wrap gap-x-3 gap-y-1 mb-3">
                {[['#e07a5f','Buscadores'],['#7c3aed','Redes Sociales'],['#3d405b','Referidos'],['#22c55e','Visibilidad']].map(([c,l]) => (
                  <span key={l as string} className="flex items-center gap-1 text-[8px] text-white/55">
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ background: c as string }} />{l}
                  </span>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                {canales.map(c => {
                  const tot = c.b + c.r + c.ref + c.v
                  return (
                    <div key={c.sucursal}>
                      <p className="text-[9px] text-white/45 mb-1">{c.sucursal}</p>
                      <div className="flex h-4 rounded overflow-hidden">
                        <div style={{ width: `${(c.b/tot)*100}%`,   background: '#e07a5f' }} />
                        <div style={{ width: `${(c.r/tot)*100}%`,   background: '#7c3aed' }} />
                        <div style={{ width: `${(c.ref/tot)*100}%`, background: '#3d405b' }} />
                        <div style={{ width: `${(c.v/tot)*100}%`,   background: '#22c55e' }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>

            {/* Tipo de cliente + Insights */}
            <motion.div variants={itemVariants} className="flex flex-col gap-3">
              <div style={boxStyle}>
                <p className="text-base font-semibold text-white mb-2">Ventas por Tipo de Cliente</p>
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 shrink-0">
                    <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                      <circle cx="18" cy="18" r="13" fill="none" stroke="#3d405b" strokeWidth="7" />
                      <circle cx="18" cy="18" r="13" fill="none" stroke="#e07a5f" strokeWidth="7"
                        strokeDasharray="42.2 81.7" strokeLinecap="butt" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-[9px] text-white/70 font-bold">48%</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    {[{ color: '#e07a5f', label: 'Sí (suscripción)', detail: '$109K · 48%' }, { color: '#3d405b', label: 'No', detail: '$117K · 52%' }].map(l => (
                      <div key={l.label} className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: l.color }} />
                        <div>
                          <p className="text-[9px] text-white/80 font-semibold">{l.label}</p>
                          <p className="text-[8px] text-white/45">{l.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ ...boxStyle, flex: 1 }}>
                <p className="text-base font-semibold text-white mb-2">Insights</p>
                <ul className="space-y-2">
                  {[
                    'Alimento concentra 50,6% de los ingresos; debe ser prioridad comercial y de inventario.',
                    'Recompra de 46,6%: existe fidelización, pero se recomienda campaña de retención por categoría y canal.',
                    'Uno de cada dos clientes adoptó el modelo de suscripción; oportunidad de incrementar ingresos recurrentes.',
                  ].map(t => (
                    <li key={t} className="text-[9px] text-white/60 flex items-start gap-1.5 leading-snug">
                      <span className="text-primary shrink-0 mt-px">·</span>{t}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Ventas por Categoría */}
            <motion.div variants={itemVariants} style={boxStyle}>
              <p className="text-base font-semibold text-white mb-3">Ventas por Categoría de Producto</p>
              <div className="flex flex-col gap-3">
                {categories.map(c => (
                  <div key={c.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-[9px] text-white/70">{c.name}</span>
                      <span className="text-[9px] text-white/50 font-semibold">${c.value}K</span>
                    </div>
                    <div className="h-4 rounded overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                      <div className="h-full rounded" style={{ width: `${c.pct}%`, background: c.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Tendencia Mensual */}
          <motion.div variants={itemVariants} style={boxStyle}>
            <p className="text-base font-semibold text-white mb-3">Tendencia Mensual · Ingresos (miles $)</p>
            {(() => {
              const W = 1100, H = 90, pad = { l: 8, r: 8, t: 18, b: 20 }
              const min = 15, max = 23
              const xs = monthlyData.map((_, i) => pad.l + (i / (monthlyData.length - 1)) * (W - pad.l - pad.r))
              const ys = monthlyData.map(d => pad.t + (1 - (d.value - min) / (max - min)) * (H - pad.t - pad.b))
              const line = xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${x},${ys[i]}`).join(' ')
              const area = `${line} L${xs[xs.length-1]},${H - pad.b} L${xs[0]},${H - pad.b} Z`
              return (
                <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: '90px' }}>
                  <defs>
                    <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#e07a5f" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#e07a5f" stopOpacity="0.05" />
                    </linearGradient>
                  </defs>
                  {/* grid lines */}
                  {[16,18,20,22].map(v => {
                    const y = pad.t + (1 - (v - min) / (max - min)) * (H - pad.t - pad.b)
                    return <line key={v} x1={pad.l} x2={W - pad.r} y1={y} y2={y} stroke="rgba(255,255,255,0.07)" strokeWidth="0.5" />
                  })}
                  {/* area fill */}
                  <path d={area} fill="url(#trendGrad)" />
                  {/* line */}
                  <path d={line} fill="none" stroke="#e07a5f" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
                  {/* dots + labels */}
                  {xs.map((x, i) => (
                    <g key={i}>
                      <text x={x} y={ys[i] - 4} textAnchor="middle" fontSize="6" fill="rgba(255,255,255,0.6)">${monthlyData[i].value}</text>
                      <circle cx={x} cy={ys[i]} r="2.5" fill="#e07a5f" stroke="#1a1a2e" strokeWidth="1" />
                      <text x={x} y={H - 4} textAnchor="middle" fontSize="6.5" fill="rgba(255,255,255,0.4)">{monthlyData[i].month}</text>
                    </g>
                  ))}
                </svg>
              )
            })()}
          </motion.div>

        </div>
      </motion.div>
    </div>
  )
}

// Slide 11: Customer Lifecycle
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
export function SlideCierre() {
  const conclusiones = [
    'El modelo de suscripción ya es un pilar del negocio.',
    'La fidelización es positiva, pero existe margen de mejora.',
    'La categoría Alimento impulsa el crecimiento del negocio.',
  ]
  const problemas = [
    'Registros repetidos y necesidad de identificar clientes únicos.',
    'Ausencia de datos reales para calcular CAC.',
    'Falta de variables explícitas de churn y cancelación para calcular retención de manera exacta.',
  ]

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-gradient-radial" />
      <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />

      <motion.div variants={containerVariants} initial="hidden" animate="visible"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-8 lg:px-16 py-16"
      >
        <div className="max-w-4xl mx-auto w-full">

          <motion.div variants={itemVariants} className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-4">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="text-[10px] tracking-widest uppercase text-white/80">Análisis Final</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-6">

            {/* Conclusiones */}
            <motion.div variants={itemVariants} className="glass rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                </div>
                <h3 className="font-serif text-xl text-white">Conclusiones</h3>
              </div>
              <div className="flex flex-col gap-3">
                {conclusiones.map((c, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5"
                      style={{ background: 'rgba(129,178,154,0.2)', color: 'var(--accent)' }}>{i + 1}</span>
                    <p className="text-white/80 text-sm leading-relaxed">{c}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Problemas */}
            <motion.div variants={itemVariants} className="glass rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-primary" />
                </div>
                <h3 className="font-serif text-xl text-white">Limitaciones de datos</h3>
              </div>
              <div className="flex flex-col gap-3">
                {problemas.map((p, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5"
                      style={{ background: 'rgba(224,122,95,0.2)', color: 'var(--primary)' }}>{i + 1}</span>
                    <p className="text-white/80 text-sm leading-relaxed">{p}</p>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </motion.div>
    </div>
  )
}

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
