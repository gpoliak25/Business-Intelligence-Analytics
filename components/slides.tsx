"use client"

import { motion } from "framer-motion"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

export function SlideHero() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-16"
    >
      <motion.div variants={itemVariants} className="text-center max-w-4xl mx-auto">
        <p className="text-[10px] sm:text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase text-muted-foreground mb-4 sm:mb-6">
          Business Intelligence & Analytics · MBA
        </p>
        
        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold text-foreground mb-4 sm:mb-6 tracking-tight">
          HappyPaws
        </h1>
        
        <motion.div 
          variants={itemVariants}
          className="w-16 sm:w-24 h-0.5 bg-primary mx-auto mb-6 sm:mb-8"
        />
        
        <motion.p 
          variants={itemVariants}
          className="font-serif text-xl sm:text-2xl md:text-3xl text-foreground/80 mb-4 sm:mb-6 italic"
        >
          Del producto a la comunidad
        </motion.p>
        
        <motion.p 
          variants={itemVariants}
          className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed px-4"
        >
          El modelo de negocio y las métricas que sostienen una historia.
        </motion.p>
      </motion.div>

      <motion.div 
        variants={itemVariants}
        className="mt-12 sm:mt-16 md:mt-20 text-center"
      >
        <div className="border border-border rounded-xl sm:rounded-2xl px-4 sm:px-8 py-4 sm:py-6 bg-card/50 backdrop-blur-sm">
          <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3">Equipo</p>
          <p className="text-xs sm:text-sm md:text-base text-foreground leading-relaxed">
            Gisela Poliak · Víctor Camacho · Marianela Aparicio · Jhon Villarreal · Cristian Díaz
          </p>
          <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-border">
            <p className="text-[10px] sm:text-xs text-muted-foreground">
              Docente: Lic. Verónica Lourdes Tomich · Universidad de Palermo · Junio 2026
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-24 sm:bottom-32 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center pt-1.5 sm:pt-2"
        >
          <motion.div className="w-1 h-1.5 sm:w-1.5 sm:h-2 bg-muted-foreground/50 rounded-full" />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export function SlideWhy() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-16"
    >
      <motion.div variants={itemVariants} className="max-w-4xl mx-auto text-center">
        <p className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase text-primary mb-4 sm:mb-6">
          El Porqué de la Marca
        </p>
        
        <motion.blockquote 
          variants={itemVariants}
          className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground mb-8 sm:mb-12 leading-tight px-2"
        >
          {'"'}La mascota es parte de la familia.{'"'}
        </motion.blockquote>

        <motion.p 
          variants={itemVariants}
          className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 sm:mb-16 leading-relaxed px-4"
        >
          Toda buena historia empieza con un porqué: no vendemos productos sueltos, 
          ofrecemos cuidado integral en un entorno amigable.
        </motion.p>

        <motion.div 
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6"
        >
          {["Cuidado integral", "Entorno amigable", "Profesional"].map((item, idx) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + idx * 0.15, duration: 0.5 }}
              className="px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 bg-primary/10 rounded-full border border-primary/20"
            >
              <span className="text-sm sm:text-base md:text-lg font-medium text-primary">{item}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export function SlideConflict() {
  const tensions = [
    { title: "Información dispersa", subtitle: "y calidad dispar" },
    { title: "Servicios separados", subtitle: "estética, salud, juego" },
    { title: "Poca confianza", subtitle: "sin un referente" },
    { title: "Muchas decisiones", subtitle: "en lugares distintos" },
  ]

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-16"
    >
      <motion.div variants={itemVariants} className="max-w-5xl mx-auto w-full">
        <p className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase text-primary mb-3 sm:mb-4 text-center">
          Acto I · El Conflicto
        </p>
        
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-8 sm:mb-12 text-center">
          El protagonista y su necesidad
        </h2>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
          <motion.div 
            variants={itemVariants}
            className="bg-card rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-border"
          >
            <h3 className="font-serif text-xl sm:text-2xl text-foreground mb-3 sm:mb-4">Nuestro protagonista</h3>
            <p className="text-muted-foreground mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
              El dueño de una mascota que quiere darle lo mejor... 
              y la considera un miembro más de la familia.
            </p>
            <div className="inline-block bg-primary/10 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg">
              <span className="text-primary text-sm sm:text-base font-medium">
                Lo que busca: un único lugar confiable
              </span>
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="font-serif text-xl sm:text-2xl text-foreground mb-4 sm:mb-6">Su tensión hoy: un mundo fragmentado</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {tensions.map((tension, idx) => (
                <motion.div
                  key={tension.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + idx * 0.1, duration: 0.5 }}
                  className="bg-muted rounded-lg sm:rounded-xl p-3 sm:p-4 border border-border"
                >
                  <p className="font-medium text-foreground text-sm sm:text-base">{tension.title}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">{tension.subtitle}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function SlideValueProp() {
  const values = [
    {
      title: "Productos de calidad",
      description: "Alimentos saludables y accesorios seleccionados.",
    },
    {
      title: "Servicios completos",
      description: "Estética, salud y entretenimiento bajo un mismo techo.",
    },
    {
      title: "Entorno amigable",
      description: "Atención profesional y cercana que genera confianza.",
    },
  ]

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-16"
    >
      <motion.div variants={itemVariants} className="max-w-5xl mx-auto w-full text-center">
        <p className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase text-primary mb-3 sm:mb-4">
          Acto II · La Propuesta de Valor
        </p>
        
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-3 sm:mb-4">
          La respuesta de HappyPaws
        </h2>

        <motion.p 
          variants={itemVariants}
          className="font-serif text-lg sm:text-xl md:text-2xl text-muted-foreground mb-10 sm:mb-16 italic px-4"
        >
          {'"'}Un único lugar para el cuidado integral de la mascota.{'"'}
        </motion.p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {values.map((value, idx) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + idx * 0.15, duration: 0.5 }}
              className="bg-card rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-border text-left hover:border-primary/30 transition-colors"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 sm:mb-6">
                <span className="text-lg sm:text-xl font-serif font-bold text-primary">{idx + 1}</span>
              </div>
              <h3 className="font-serif text-lg sm:text-xl text-foreground mb-2 sm:mb-3">{value.title}</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export function SlideCanvas() {
  const canvasItems = [
    { section: "Socios Clave", items: ["Veterinarias", "Influencers", "Proveedores", "Organizadores de eventos"], color: "bg-chart-1/10 border-chart-1/20" },
    { section: "Actividades Clave", items: ["Venta y asesoría", "Fidelización", "Marketing y eventos"], color: "bg-chart-2/10 border-chart-2/20" },
    { section: "Recursos Clave", items: ["Tienda y stock", "CRM/e-commerce", "Equipo", "Marca"], color: "bg-chart-3/10 border-chart-3/20" },
    { section: "Propuesta de Valor", items: ["Cuidado integral en un solo lugar: productos + servicios, entorno amigable y profesional"], color: "bg-primary/10 border-primary/30" },
    { section: "Relación con Clientes", items: ["Asesoría", "Comunidad", "Membresía", "Soporte continuo"], color: "bg-chart-4/10 border-chart-4/20" },
    { section: "Canales", items: ["Tienda física", "E-commerce", "Redes", "Eventos"], color: "bg-chart-5/10 border-chart-5/20" },
    { section: "Segmentos de Clientes", items: ["Dueños que ven a su mascota como familia y buscan calidad y cercanía"], color: "bg-accent/10 border-accent/20" },
  ]

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pb-24"
    >
      <motion.div variants={itemVariants} className="max-w-6xl mx-auto w-full">
        <p className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase text-primary mb-3 sm:mb-4 text-center">
          Acto II · El Modelo de Negocio
        </p>
        
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-8 sm:mb-12 text-center">
          Business Model Canvas
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {canvasItems.map((item, idx) => (
            <motion.div
              key={item.section}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + idx * 0.08, duration: 0.4 }}
              className={`rounded-lg sm:rounded-xl p-3 sm:p-4 border ${item.color} ${
                item.section === "Propuesta de Valor" ? "col-span-2 md:col-span-1" : ""
              }`}
            >
              <h4 className="text-xs sm:text-sm font-semibold text-foreground mb-2 uppercase tracking-wide">
                {item.section}
              </h4>
              <ul className="space-y-1">
                {item.items.map((text) => (
                  <li key={text} className="text-[10px] sm:text-xs text-muted-foreground leading-relaxed">
                    · {text}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div 
          variants={itemVariants}
          className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
        >
          <div className="bg-muted rounded-lg sm:rounded-xl p-3 sm:p-4 border border-border">
            <h4 className="text-xs sm:text-sm font-semibold text-foreground mb-2 uppercase tracking-wide">
              Estructura de Costos
            </h4>
            <p className="text-[10px] sm:text-xs text-muted-foreground">
              Inventario · Marketing · Personal · Logística de cajas · Tecnología
            </p>
          </div>
          <div className="bg-primary/5 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-primary/20">
            <h4 className="text-xs sm:text-sm font-semibold text-foreground mb-2 uppercase tracking-wide">
              Fuentes de Ingreso
            </h4>
            <p className="text-[10px] sm:text-xs text-muted-foreground">
              Venta de productos y servicios + HappyPaws Plus + Suscripción de cajas (ingresos recurrentes)
            </p>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export function SlideCustomerArc() {
  const steps = [
    { num: 1, title: "Atracción", description: "Llega por marketing, eventos y redes sociales." },
    { num: 2, title: "Experiencia", description: "Vive un asesoramiento cercano en tienda y online." },
    { num: 3, title: "Fidelización", description: "Se queda por la membresía y las cajas sorpresa." },
  ]

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-16"
    >
      <motion.div variants={itemVariants} className="max-w-5xl mx-auto w-full text-center">
        <p className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase text-primary mb-3 sm:mb-4">
          Acto II · El Arco del Cliente
        </p>
        
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-10 sm:mb-16">
          El recorrido del protagonista
        </h2>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-16">
          {steps.map((step, idx) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + idx * 0.2, duration: 0.5 }}
              className="relative"
            >
              <div className="bg-card rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-border h-full">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                  <span className="text-xl sm:text-2xl font-bold text-primary-foreground">{step.num}</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl text-foreground mb-2 sm:mb-3">{step.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
              {idx < 2 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-2xl text-primary">
                  →
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div 
          variants={itemVariants}
          className="bg-muted rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-border inline-block"
        >
          <p className="text-sm sm:text-base text-foreground">
            <span className="font-semibold text-primary">Atracción</span>
            <span className="mx-2 sm:mx-3 text-muted-foreground">→</span>
            <span className="font-semibold text-primary">Experiencia</span>
            <span className="mx-2 sm:mx-3 text-muted-foreground">→</span>
            <span className="font-semibold text-primary">Fidelización</span>
            <span className="text-muted-foreground ml-2 sm:ml-3">: la columna vertebral del relato.</span>
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export function SlideInflection() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-16"
    >
      <motion.div variants={itemVariants} className="max-w-5xl mx-auto w-full text-center">
        <p className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase text-primary mb-3 sm:mb-4">
          Acto II · El Punto de Inflexión
        </p>
        
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-10 sm:mb-16">
          El giro: de transacción a relación
        </h2>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="bg-muted rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-border text-left"
          >
            <h3 className="font-serif text-2xl sm:text-3xl text-foreground mb-4 sm:mb-6">Compra puntual</h3>
            <ul className="space-y-3 sm:space-y-4">
              {["Una venta aislada", "El cliente puede no volver", "Ingreso impredecible"].map((item) => (
                <li key={item} className="flex items-start gap-2 sm:gap-3 text-muted-foreground">
                  <span className="text-muted-foreground/50 text-lg">•</span>
                  <span className="text-sm sm:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="bg-primary/10 rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-primary/30 text-left"
          >
            <h3 className="font-serif text-2xl sm:text-3xl text-primary mb-4 sm:mb-6">Vínculo continuo</h3>
            <ul className="space-y-3 sm:space-y-4">
              {[
                "HappyPaws Plus (membresía)",
                "Suscripción de cajas sorpresa",
                "Ingresos recurrentes y comunidad"
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 sm:gap-3 text-foreground">
                  <span className="text-primary text-lg">✓</span>
                  <span className="text-sm sm:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function SlideProof() {
  const metrics = [
    { name: "CAC", label: "Minimizar el costo de adquisición" },
    { name: "CRR", label: "Maximizar la retención" },
    { name: "MRR", label: "Aprovechar los ingresos recurrentes" },
  ]

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-16"
    >
      <motion.div variants={itemVariants} className="max-w-4xl mx-auto w-full text-center">
        <p className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase text-primary mb-3 sm:mb-4">
          Acto III · La Prueba
        </p>
        
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-4 sm:mb-6">
          ¿Cómo sabemos si la historia funciona?
        </h2>

        <motion.p 
          variants={itemVariants}
          className="text-base sm:text-lg text-muted-foreground mb-10 sm:mb-16 max-w-2xl mx-auto leading-relaxed px-4"
        >
          Una buena historia se valida con datos. El caso marca dos prioridades, 
          y sumamos una tercera por el peso del modelo recurrente.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
          {metrics.map((metric, idx) => (
            <motion.div
              key={metric.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + idx * 0.15, duration: 0.5 }}
              className="bg-card rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-border hover:border-primary/30 transition-colors"
            >
              <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">{metric.label}</p>
              <p className="font-mono text-3xl sm:text-4xl md:text-5xl font-bold text-primary">→{metric.name}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export function SlideKPIs() {
  const kpis = [
    {
      acronym: "CAC",
      name: "Costo de Adquisición",
      formula: "Inversión en marketing y ventas ÷ N.º de clientes nuevos",
      measures: "Cuánto cuesta, en promedio, conseguir un cliente nuevo.",
    },
    {
      acronym: "CRR",
      name: "Tasa de Retención",
      formula: "(Clientes al final − nuevos) ÷ clientes al inicio × 100",
      measures: "Qué porcentaje de clientes sigue comprando o renovando.",
    },
    {
      acronym: "MRR",
      name: "Ingreso Recurrente Mensual",
      formula: "Ingresos por HappyPaws Plus + suscripción de cajas",
      measures: "La porción de ingreso predecible y recurrente del negocio.",
    },
  ]

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pb-24"
    >
      <motion.div variants={itemVariants} className="max-w-6xl mx-auto w-full">
        <p className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase text-primary mb-3 sm:mb-4 text-center">
          Acto III · La Métrica
        </p>
        
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-10 sm:mb-16 text-center">
          Los 3 KPIs estratégicos
        </h2>

        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
          {kpis.map((kpi, idx) => (
            <motion.div
              key={kpi.acronym}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + idx * 0.15, duration: 0.5 }}
              className="bg-card rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 border border-border"
            >
              <div className="text-center mb-4 sm:mb-6">
                <span className="font-mono text-3xl sm:text-4xl md:text-5xl font-bold text-primary">{kpi.acronym}</span>
                <p className="text-sm sm:text-base text-foreground mt-1 sm:mt-2">{kpi.name}</p>
              </div>
              
              <div className="space-y-3 sm:space-y-4">
                <div className="bg-muted rounded-lg p-3 sm:p-4">
                  <p className="text-[10px] sm:text-xs uppercase tracking-wider text-muted-foreground mb-1 sm:mb-2">Fórmula</p>
                  <p className="text-xs sm:text-sm text-foreground font-mono leading-relaxed">{kpi.formula}</p>
                </div>
                
                <div>
                  <p className="text-[10px] sm:text-xs uppercase tracking-wider text-muted-foreground mb-1 sm:mb-2">Qué mide</p>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{kpi.measures}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export function SlideLifecycle() {
  const stages = [
    { num: 1, stage: "Atracción y captación", kpi: "CAC", responsible: "Marketing", frequency: "Mensual" },
    { num: 2, stage: "Conversión y 1ª compra", kpi: "Tasa de conversión", responsible: "Ventas / e-commerce", frequency: "Semanal" },
    { num: 3, stage: "Fidelización (Plus)", kpi: "MRR", responsible: "Marketing / CRM", frequency: "Mensual" },
    { num: 4, stage: "Retención y comunidad", kpi: "Retención (CRR)", responsible: "Atención / CRM", frequency: "Mensual" },
  ]

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pb-24"
    >
      <motion.div variants={itemVariants} className="max-w-5xl mx-auto w-full">
        <p className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase text-primary mb-3 sm:mb-4 text-center">
          Acto III · Proceso y Gobierno de Datos
        </p>
        
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-10 sm:mb-16 text-center">
          Los KPIs en el ciclo de vida del cliente
        </h2>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
          {stages.map((stage, idx) => (
            <motion.div
              key={stage.stage}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + idx * 0.1, duration: 0.5 }}
              className="bg-card rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-border flex gap-4 sm:gap-5"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-lg sm:text-xl font-bold text-primary-foreground">{stage.num}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-base sm:text-lg text-foreground mb-2 sm:mb-3">{stage.stage}</h3>
                <div className="space-y-1 sm:space-y-2">
                  <p className="text-xs sm:text-sm">
                    <span className="text-muted-foreground">KPI:</span>{" "}
                    <span className="font-mono text-primary">{stage.kpi}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    <span className="text-muted-foreground/70">Responsable:</span> {stage.responsible}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    <span className="text-muted-foreground/70">Frecuencia:</span> {stage.frequency}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export function SlideMeasurable() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-16"
    >
      <motion.div variants={itemVariants} className="max-w-4xl mx-auto w-full text-center">
        <p className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase text-primary mb-3 sm:mb-4">
          Acto III · El Cierre Medible
        </p>
        
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-8 sm:mb-12">
          La historia tiene un final que se puede medir
        </h2>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
          className="bg-card rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-12 border border-border mb-8 sm:mb-12"
        >
          <div className="font-mono text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-primary mb-4 sm:mb-6">
            ≈51%
          </div>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed px-2">
            de las transacciones ya provienen del modelo recurrente 
            (HappyPaws Plus + cajas).
          </p>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          className="flex justify-center gap-4 sm:gap-8 mb-6 sm:mb-8"
        >
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-3 h-3 sm:w-4 sm:h-4 bg-primary rounded" />
            <span className="text-xs sm:text-sm text-muted-foreground">Modelo recurrente (51%)</span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-3 h-3 sm:w-4 sm:h-4 bg-muted-foreground/30 rounded" />
            <span className="text-xs sm:text-sm text-muted-foreground">Otras (49%)</span>
          </div>
        </motion.div>

        <motion.p 
          variants={itemVariants}
          className="text-sm sm:text-base text-muted-foreground italic px-4"
        >
          Valida empíricamente el viraje: el foco en retención y suscripción no es intuición, 
          es realidad en los números.
        </motion.p>
      </motion.div>
    </motion.div>
  )
}

export function SlideConclusion() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-16"
    >
      <motion.div variants={itemVariants} className="max-w-4xl mx-auto w-full text-center">
        <p className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase text-primary mb-6 sm:mb-8">
          Conclusión
        </p>
        
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-8 sm:mb-12">
          La historia, en una línea:
        </h2>

        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 md:gap-6 mb-10 sm:mb-16"
        >
          {["Atraer", "Dar una gran experiencia", "Construir comunidad leal"].map((step, idx) => (
            <div key={step} className="flex items-center gap-3 sm:gap-4 md:gap-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + idx * 0.2, duration: 0.5 }}
                className="bg-primary/10 px-4 sm:px-6 py-2 sm:py-3 rounded-full border border-primary/20"
              >
                <span className="text-sm sm:text-base md:text-lg font-medium text-primary whitespace-nowrap">{step}</span>
              </motion.div>
              {idx < 2 && <span className="hidden sm:inline text-xl sm:text-2xl text-primary">→</span>}
            </div>
          ))}
        </motion.div>

        <motion.div 
          variants={itemVariants}
          className="bg-card rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-border mb-10 sm:mb-16"
        >
          <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">Gestionable con 3 KPIs:</p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6">
            {["CAC", "CRR", "MRR"].map((kpi, idx) => (
              <motion.span
                key={kpi}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + idx * 0.1, duration: 0.4 }}
                className="font-mono text-2xl sm:text-3xl md:text-4xl font-bold text-primary"
              >
                {kpi}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.p 
          variants={itemVariants}
          className="text-sm sm:text-base md:text-lg text-muted-foreground mb-10 sm:mb-16 px-4"
        >
          Atraer · gran experiencia · ingresos recurrentes —y el 51% recurrente confirma que el camino es el correcto.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-center"
        >
          <h3 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground mb-4 sm:mb-6">
            ¡Gracias!
          </h3>
          <div className="w-16 sm:w-24 h-0.5 bg-primary mx-auto" />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
