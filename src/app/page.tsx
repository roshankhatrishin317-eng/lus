'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { GlowButton } from '@/components/ui/GlowButton'
import { GlassCard } from '@/components/ui/GlassCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { AnimatedCard } from '@/components/ui/AnimatedCard'
import { ParallaxSection } from '@/components/ui/ParallaxSection'
import { MagneticButton } from '@/components/ui/MagneticButton'
import Image from 'next/image'

const services = [
  {
    title: 'Signature Charm Set',
    description: 'Our most popular service with custom nail art and premium charms',
    duration: '90 min',
    price: 'From $85',
    icon: '✨'
  },
  {
    title: 'Bridal Atelier',
    description: 'Elegant designs perfect for your special day',
    duration: '120 min',
    price: 'From $120',
    icon: '👰'
  },
  {
    title: 'Express Refresh',
    description: 'Quick touch-up for busy schedules',
    duration: '45 min',
    price: 'From $45',
    icon: '⚡'
  },
  {
    title: 'Luxury Extensions',
    description: 'Premium gel extensions with artistic detailing',
    duration: '150 min',
    price: 'From $150',
    icon: '💎'
  }
]

const portfolioImages = [
  { id: 1, style: 'Chrome Dreams', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400', technician: 'Sarah' },
  { id: 2, style: 'Floral Fantasy', image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=400', technician: 'Emma' },
  { id: 3, style: 'Minimalist Chic', image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=400', technician: 'Lily' },
  { id: 4, style: 'Glitter Bomb', image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=400', technician: 'Sarah' },
  { id: 5, style: 'French Twist', image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=400', technician: 'Emma' },
  { id: 6, style: 'Abstract Art', image: 'https://images.unsplash.com/photo-1606924735276-fbb5b325e933?w=400', technician: 'Lily' }
]

const testimonials = [
  {
    name: 'Jessica M.',
    service: 'Signature Charm Set',
    rating: 5,
    quote: 'Absolutely obsessed with my nails! The attention to detail is incredible, and the charms are so unique. Will definitely be back!'
  },
  {
    name: 'Ashley R.',
    service: 'Bridal Atelier',
    rating: 5,
    quote: 'Perfect nails for my wedding day! The team understood exactly what I wanted and delivered beyond expectations.'
  },
  {
    name: 'Maria K.',
    service: 'Luxury Extensions',
    rating: 5,
    quote: 'The most relaxing and professional nail experience I\'ve ever had. The salon ambiance is dreamy!'
  }
]

export default function HomePage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      })
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  }

  const staggerChildren = {
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <>
      {/* Enhanced Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden perspective-1000">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 transition-all duration-[3000ms]"
            style={{
              transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`
            }}
          />
          <div className="absolute inset-0 bg-gradient-hero opacity-30 animate-gradient-shift" />
        </div>
        
        {/* Floating Blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="blob-1 w-96 h-96 -top-48 -left-48" />
          <div className="blob-2 w-96 h-96 -bottom-48 -right-48" />
          <div className="blob-3 w-64 h-64 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
        
        {/* 3D Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div 
            className="absolute top-20 left-10 text-4xl"
            animate={{ 
              y: [0, -30, 0],
              rotate: [0, 360, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{
              transform: `translateZ(${mousePosition.x * 0.1}px)`
            }}
          >
            <span className="drop-shadow-2xl">✨</span>
          </motion.div>
          <motion.div 
            className="absolute top-40 right-20 text-3xl"
            animate={{ 
              y: [0, 20, 0],
              rotate: [0, -180, -360]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          >
            <span className="drop-shadow-2xl">💎</span>
          </motion.div>
          <motion.div 
            className="absolute bottom-20 left-1/4 text-2xl"
            animate={{ 
              x: [-20, 20, -20],
              y: [0, -15, 0]
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5
            }}
          >
            <span className="drop-shadow-2xl">🌟</span>
          </motion.div>
          <motion.div 
            className="absolute bottom-40 right-1/3 text-3xl"
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          >
            <span className="drop-shadow-2xl">💫</span>
          </motion.div>
        </div>
        
        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
            variants={staggerChildren}
            className="space-y-6"
          >
            <motion.h1 
              variants={fadeInUp}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-script text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent animate-gradient-shift"
            >
              Welcome to The Lums Charms
            </motion.h1>
            
            <motion.div
              variants={fadeInUp}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            >
              <h2 className="text-5xl md:text-7xl font-display font-bold text-neutral-900 mb-6 leading-tight">
                Charm Your Nails,<br />
                <span className="text-shimmer">Charm Your World</span>
              </h2>
            </motion.div>
            
            <motion.p 
              variants={fadeInUp}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="text-xl text-neutral-700 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Modern nail artistry crafted with luminous detail and luxe care. 
              Every set is a custom piece of art tailored to your unique style.
            </motion.p>
            
            <motion.div 
              variants={fadeInUp}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <MagneticButton>
                <GlowButton href="/booking" size="lg">
                  Book Your Glow ✨
                </GlowButton>
              </MagneticButton>
              <MagneticButton>
                <GlowButton href="/portfolio" variant="secondary" size="lg">
                  Explore Portfolio 💅
                </GlowButton>
              </MagneticButton>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Enhanced Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="text-neutral-600 text-sm font-medium tracking-wider uppercase">Scroll for magic</span>
            <div className="mt-3">
              <motion.div
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-3xl text-primary"
              >
                ↓
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </section>
      
      {/* Enhanced Signature Services */}
      <ParallaxSection speed={0.3}>
        <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-50 to-neutral-100 -z-10" />
          
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerChildren}
            >
              <SectionHeading
                tagline="Our Services"
                heading="Signature Charm Collections"
                description="From express refreshes to luxury transformations, find your perfect nail experience"
              />
            </motion.div>
            
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={staggerChildren}
            >
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  variants={fadeInUp}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <AnimatedCard 
                    className="h-full p-6" 
                    glowColor={index % 3 === 0 ? 'primary' : index % 3 === 1 ? 'secondary' : 'accent'}
                  >
                    <motion.div 
                      className="text-5xl mb-4"
                      whileHover={{ rotate: [0, -10, 10, 0], scale: 1.2 }}
                      transition={{ duration: 0.5 }}
                    >
                      {service.icon}
                    </motion.div>
                    <h3 className="font-display text-xl font-semibold mb-2 text-neutral-900">{service.title}</h3>
                    <p className="text-neutral-600 text-sm mb-4 leading-relaxed">{service.description}</p>
                    <div className="flex justify-between items-center text-sm mt-auto pt-4 border-t border-neutral-200">
                      <span className="text-neutral-500">{service.duration}</span>
                      <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                        {service.price}
                      </span>
                    </div>
                  </AnimatedCard>
                </motion.div>
              ))}
            </motion.div>
          
            <motion.div 
              className="text-center mt-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <MagneticButton>
                <GlowButton href="/services" variant="secondary" size="lg">
                  View All Services →
                </GlowButton>
              </MagneticButton>
            </motion.div>
          </div>
        </section>
      </ParallaxSection>
      
      {/* Enhanced Portfolio Preview */}
      <ParallaxSection speed={0.2}>
        <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-secondary/10 to-transparent rounded-full blur-3xl" />
          </div>
          
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerChildren}
            >
              <SectionHeading
                tagline="Portfolio"
                heading="Signature Looks"
                description="Browse our latest nail art creations and find your inspiration"
              />
            </motion.div>
            
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-3 gap-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={staggerChildren}
            >
              {portfolioImages.map((item, index) => (
                <motion.div
                  key={item.id}
                  variants={fadeInUp}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  className="group"
                >
                  <div className="relative overflow-hidden rounded-3xl cursor-pointer">
                    <motion.div 
                      className="aspect-square relative"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                      <Image
                        src={item.image}
                        alt={item.style}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                        <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                          <p className="font-display text-xl font-bold text-white mb-1">{item.style}</p>
                          <p className="text-sm text-white/80">by {item.technician}</p>
                          <motion.div 
                            className="mt-3"
                            initial={{ opacity: 0 }}
                            whileHover={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                          >
                            <span className="inline-flex items-center text-white text-sm font-medium">
                              View Details 
                              <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                            </span>
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>
                    
                    {/* Hover border effect */}
                    <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-primary/50 transition-all duration-500 pointer-events-none" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          
            <motion.div 
              className="text-center mt-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <MagneticButton>
                <GlowButton href="/portfolio" size="lg">
                  View Full Portfolio →
                </GlowButton>
              </MagneticButton>
            </motion.div>
          </div>
        </section>
      </ParallaxSection>
      
      {/* Enhanced Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-neutral-100 to-neutral-50 relative">
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 text-6xl opacity-10 rotate-12">💅</div>
        <div className="absolute bottom-10 right-10 text-6xl opacity-10 -rotate-12">✨</div>
        
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerChildren}
          >
            <SectionHeading
              tagline="Happy Clients"
              heading="Sparkling Reviews"
              description="See what our charmed clients have to say"
            />
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerChildren}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                variants={fadeInUp}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <AnimatedCard className="h-full p-6" glowColor={index === 0 ? 'primary' : index === 1 ? 'secondary' : 'accent'}>
                  <div className="flex mb-4 gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.span 
                        key={i} 
                        className="text-2xl"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
                      >
                        ⭐
                      </motion.span>
                    ))}
                  </div>
                  <p className="text-neutral-700 mb-6 italic leading-relaxed text-lg">
                    "{testimonial.quote}"
                  </p>
                  <div className="border-t border-neutral-200 pt-4">
                    <p className="font-display font-semibold text-lg">{testimonial.name}</p>
                    <p className="text-sm text-primary font-medium">{testimonial.service}</p>
                  </div>
                </AnimatedCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* Enhanced CTA Section */}
      <ParallaxSection speed={0.5}>
        <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, type: "spring" }}
            >
              {/* Animated background card */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/30 rounded-[3rem] blur-2xl"
                animate={{
                  scale: [1, 1.05, 1],
                  rotate: [0, 1, -1, 0]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              <div className="relative glass-effect rounded-[3rem] p-12 md:p-16 overflow-hidden">
                {/* Floating decorations */}
                <motion.div 
                  className="absolute top-4 right-4 text-3xl"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                >
                  ✨
                </motion.div>
                <motion.div 
                  className="absolute bottom-4 left-4 text-3xl"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                >
                  💎
                </motion.div>
                
                <motion.h2 
                  className="font-script text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent mb-4"
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  style={{
                    backgroundSize: "200% 200%"
                  }}
                >
                  Ready to Shine?
                </motion.h2>
                
                <h3 className="text-4xl md:text-5xl font-display font-bold mb-6 text-neutral-900">
                  Book Your Charm Session Today
                </h3>
                
                <p className="text-lg text-neutral-700 mb-10 max-w-2xl mx-auto leading-relaxed">
                  Transform your nails into miniature masterpieces. Our talented artists are ready 
                  to bring your vision to life with premium products and meticulous attention to detail.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <MagneticButton strength={20}>
                    <GlowButton href="/booking" size="lg">
                      Reserve Your Spot 💅
                    </GlowButton>
                  </MagneticButton>
                  <MagneticButton strength={20}>
                    <GlowButton href="/contact" variant="tertiary" size="lg">
                      Have Questions? Contact Us
                    </GlowButton>
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </ParallaxSection>
      
      {/* Enhanced Instagram Feed */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-neutral-100 to-neutral-50 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <motion.div 
            className="absolute -top-20 -right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl"
            animate={{
              x: [0, 30, 0],
              y: [0, -30, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
        
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerChildren}
          >
            <SectionHeading
              tagline="Follow Us"
              heading="@TheLumsCharms"
              description="Join our sparkle squad on Instagram for daily nail inspiration"
            />
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-3 md:grid-cols-6 gap-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerChildren}
          >
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="relative group cursor-pointer"
              >
                <div className="aspect-square bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 rounded-2xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 1 }}
                        transition={{ type: "spring" }}
                        className="text-white text-3xl"
                      >
                        ❤️
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div 
            className="text-center mt-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <MagneticButton>
              <GlowButton href="https://instagram.com" variant="secondary" size="lg">
                Follow on Instagram @TheLumsCharms →
              </GlowButton>
            </MagneticButton>
          </motion.div>
        </div>
      </section>
    </>
  )
}
