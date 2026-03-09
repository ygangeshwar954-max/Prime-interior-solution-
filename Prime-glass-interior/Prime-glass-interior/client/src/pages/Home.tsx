import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { ShieldCheck, Star, Gem, Home as HomeIcon, Building2, Store, Phone } from "lucide-react";
import heroImg from "@assets/IMG-20260206-WA0001_1770374744350.jpg";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />

      {/* HERO SECTION */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover opacity-40"
          >
            <source src="/videos/glass-showcase.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />
        </div>

        <div className="container mx-auto px-4 z-10 relative">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center max-w-4xl mx-auto space-y-8"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-semibold tracking-wider mb-6">
                PREMIUM INTERIOR SOLUTIONS
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight text-white mb-2">
                Prime Glass
                <span className="block text-gradient-gold mt-2">Interior & Accessories</span>
              </h1>
            </motion.div>

            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-white/70 font-light max-w-2xl mx-auto leading-relaxed">
              Special Deal on Saint-Gobain Glass. <br/>
              <span className="text-primary font-normal">Fluted Toughened Glass Available.</span>
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <a 
                href="#contact" 
                className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-full text-lg shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300"
              >
                Get a Quote
              </a>
              <a 
                href="#services" 
                className="px-8 py-4 bg-white/5 text-white border border-white/10 font-bold rounded-full text-lg hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-sm"
              >
                Our Services
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 bg-secondary/30 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative space-y-6"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary to-primary/50 rounded-2xl opacity-20 blur-lg" />
                <img 
                  src={heroImg} 
                  alt="Prime Glass Branding Card" 
                  className="relative rounded-xl border border-white/10 shadow-2xl w-full max-w-md mx-auto lg:max-w-full"
                />
              </div>
              <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-xl aspect-video">
                <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src="/videos/glass-process.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute bottom-4 left-4 text-white text-xs font-bold tracking-widest uppercase bg-primary/80 px-2 py-1 rounded">
                  Precision Crafting
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white">
                Excellence in <br/>
                <span className="text-primary">Glass Craftsmanship</span>
              </h2>
              <div className="space-y-4 text-white/70 text-lg leading-relaxed">
                <p>
                  At Prime Glass Interior & Accessories, we don't just sell glass; we provide transparency and elegance to your spaces. Located at Haffad Road, Cheeka, we specialize in premium toughened glass solutions that blend durability with modern aesthetics.
                </p>
                <p>
                  Our partnership with industry leaders like <strong>Saint-Gobain</strong> ensures that every project we undertake meets global standards of clarity and strength. From initial consultation to final installation, our team of experts focuses on precision engineering and impeccable finishes.
                </p>
                <p>
                  Whether you are looking for specialized <strong>Fluted Toughened Glass</strong> for privacy or high-performance architectural glass for structural integrity, we bring years of expertise to every square inch.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
                {[
                  { icon: ShieldCheck, title: "Strong Fittings", desc: "Durable hardware for long life" },
                  { icon: Gem, title: "Perfect Finish", desc: "Impeccable edge polishing" },
                  { icon: Star, title: "Best Quality", desc: "Saint-Gobain certified glass" },
                  { icon: HomeIcon, title: "Reasonable Price", desc: "Premium value for money" }
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg text-primary">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg">{item.title}</h4>
                      <p className="text-sm text-white/50">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Our Services</h2>
            <p className="text-white/60 text-lg">
              Comprehensive glass solutions tailored for every environment. From cozy homes to expansive corporate offices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: HomeIcon, 
                title: "Residential Interiors", 
                desc: "Elevate your home with crystal-clear shower enclosures, elegant glass railings, designer mirrors, and custom fluted glass partitions for modern living.",
                img: "/images/glass-interior_1.jpg",
                features: ["Shower Cubicles", "Glass Railings", "Decorative Mirrors"]
              },
              { 
                icon: Building2, 
                title: "Office Spaces", 
                desc: "Create productive environments with acoustic glass cabins, conference room partitions, and heavy-duty toughened glass doors for a professional look.",
                img: "/images/office-glass_1.jpg",
                features: ["Soundproof Cabins", "Conference Walls", "Toughened Doors"]
              },
              { 
                icon: Store, 
                title: "Showroom Displays", 
                desc: "Maximize visibility with premium storefronts, glass display units, and sleek architectural glazing designed to showcase your products brilliantly.",
                img: "/images/office-glass_2.jpg",
                features: ["Main Fronts", "Display Cases", "Glazing Solutions"]
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group relative bg-card hover:bg-card/80 border border-white/5 hover:border-primary/30 rounded-2xl transition-all duration-300 overflow-hidden"
              >
                <div className="h-56 overflow-hidden relative">
                   <img 
                     src={service.img} 
                     alt={service.title}
                     className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                     onError={(e) => {
                       (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=800';
                     }}
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                   <div className="absolute top-4 left-4 flex gap-2">
                     {service.features.slice(0, 1).map((f, idx) => (
                       <span key={idx} className="bg-primary/90 text-primary-foreground text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter">
                         {f}
                       </span>
                     ))}
                   </div>
                </div>
                <div className="p-8 relative">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full transition-all group-hover:bg-primary/10" />
                  <service.icon className="w-12 h-12 text-primary mb-6" />
                  <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                  <p className="text-white/60 leading-relaxed mb-6">{service.desc}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-xs text-primary flex items-center gap-2">
                        <div className="w-1 h-1 bg-primary rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US / FEATURES STRIP */}
      <section id="features" className="py-16 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-black/10">
            {[
              { value: "100%", label: "Satisfaction" },
              { value: "10+", label: "Years Exp." },
              { value: "500+", label: "Projects" },
              { value: "24/7", label: "Support" }
            ].map((stat, i) => (
              <div key={i} className="px-4">
                <div className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-2">{stat.value}</div>
                <div className="text-primary-foreground/80 font-medium uppercase tracking-widest text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white">
                Get in Touch
              </h2>
              <p className="text-white/70 text-lg">
                Ready to transform your space? Contact us today for a free consultation and quote. We are happy to discuss your requirements.
              </p>
              
              <div className="space-y-6 pt-4">
                <div className="flex items-center space-x-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <HomeIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="text-white font-bold">Visit Us</h5>
                    <p className="text-white/60">Haffad Road, Cheeka, Haryana 136034</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="text-white font-bold">Call Us</h5>
                    <p className="text-white/60">+91 94666 64819</p>
                  </div>
                </div>
              </div>
            </div>
            
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
