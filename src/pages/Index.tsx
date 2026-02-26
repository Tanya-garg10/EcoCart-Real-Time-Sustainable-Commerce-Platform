import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ScanLine, ShieldCheck, Leaf, ArrowRight, Award, Recycle, TreePine, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";
import EcoScoreRing from "@/components/EcoScoreRing";

const features = [
  {
    icon: ScanLine,
    title: "AI Lens Scan",
    desc: "Instant sustainability verification with smart product scanning.",
  },
  {
    icon: ShieldCheck,
    title: "Blockchain Verified",
    desc: "Tamper-proof eco-credentials backed by immutable records.",
  },
  {
    icon: Award,
    title: "EcoPoints Rewards",
    desc: "Earn points for every sustainable action you take.",
  },
  {
    icon: Users,
    title: "Artisan Network",
    desc: "Support verified local eco-producers directly.",
  },
];

const featuredProducts = [
  { name: "Bamboo Water Bottle", artisan: "GreenCraft Co.", score: 92, price: "$24", tag: "Bestseller" },
  { name: "Organic Cotton Tote", artisan: "EarthWeave", score: 87, price: "$18", tag: "New" },
  { name: "Recycled Glass Jar Set", artisan: "ReVive Studio", score: 95, price: "$32", tag: "Top Rated" },
];

const impactStats = [
  { icon: TreePine, value: "12,400+", label: "Trees Saved" },
  { icon: Recycle, value: "8.5 tons", label: "Waste Diverted" },
  { icon: Leaf, value: "23,000 kg", label: "CO₂ Reduced" },
  { icon: Users, value: "340+", label: "Artisans Empowered" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function Index() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Lush forest canopy" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-transparent" />
        </div>
        <div className="container relative z-10 px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-xl"
          >
            <span className="inline-flex items-center gap-2 bg-primary/20 text-primary-foreground px-4 py-1.5 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
              <Leaf className="w-4 h-4" />
              Verified Sustainability
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-primary-foreground leading-tight mb-6">
              Shop with
              <br />
              <span className="text-eco-glow">Verified Impact</span>
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-md">
              Every product scanned. Every claim verified. Every purchase makes a measurable difference.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/scan">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 text-base px-6 shadow-lg">
                  <ScanLine className="w-5 h-5" />
                  Scan a Product
                </Button>
              </Link>
              <Link to="/products">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 gap-2 text-base px-6 backdrop-blur-sm">
                  Browse Products
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 bg-accent">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {impactStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-7 h-7 text-primary" />
                </div>
                <p className="text-2xl md:text-3xl font-display font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20">
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-3">How EcoCart Works</h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Four pillars powering trust in sustainable commerce.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="bg-card border rounded-2xl p-6 eco-card-hover"
              >
                <div className="w-12 h-12 rounded-xl eco-gradient flex items-center justify-center mb-4">
                  <f.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-muted/50">
        <div className="container px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-display font-bold mb-2">Featured Eco-Products</h2>
              <p className="text-muted-foreground">Verified, sustainable, and artisan-made.</p>
            </div>
            <Link to="/products" className="hidden sm:flex items-center gap-1 text-primary font-medium text-sm hover:underline">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((p, i) => (
              <motion.div
                key={p.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="bg-card border rounded-2xl overflow-hidden eco-card-hover group"
              >
                <div className="h-48 bg-accent flex items-center justify-center relative">
                  <Leaf className="w-16 h-16 text-primary/20" />
                  <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs px-2.5 py-1 rounded-full font-medium">
                    {p.tag}
                  </span>
                  <div className="absolute top-3 right-3">
                    <EcoScoreRing score={p.score} size={52} strokeWidth={4} />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-semibold text-lg">{p.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{p.artisan}</p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xl font-bold text-foreground">{p.price}</span>
                    <div className="flex items-center gap-1 text-xs text-primary font-medium">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Blockchain Verified
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container px-4">
          <div className="rounded-3xl eco-gradient p-10 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
              Start Your Sustainable Journey
            </h2>
            <p className="text-primary-foreground/80 max-w-md mx-auto mb-8">
              Scan, verify, and shop with confidence. Every choice makes a difference.
            </p>
            <Link to="/scan">
              <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 gap-2 text-base px-8">
                <ScanLine className="w-5 h-5" />
                Scan Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-10">
        <div className="container px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md eco-gradient flex items-center justify-center">
              <Leaf className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold">EcoCart</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 EcoCart. Making sustainability verifiable.
          </p>
        </div>
      </footer>
    </div>
  );
}
