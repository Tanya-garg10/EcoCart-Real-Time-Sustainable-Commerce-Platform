import { motion } from "framer-motion";
import { useState } from "react";
import { ScanLine, Camera, ShieldCheck, Leaf, MapPin, Droplets, Zap, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import EcoScoreRing from "@/components/EcoScoreRing";

type ScanState = "idle" | "scanning" | "result";

const scanResult = {
  name: "Organic Hemp Canvas Bag",
  artisan: "NatureWeave Collective",
  origin: "Rajasthan, India",
  score: 89,
  carbon: "0.3 kg CO₂",
  materials: ["Hemp (72%)", "Organic Cotton (28%)"],
  certifications: ["GOTS Certified", "Fair Trade"],
  comparison: { conventional: "2.1 kg CO₂", thisProduct: "0.3 kg CO₂", saved: "85%" },
};

export default function ScanPage() {
  const [state, setState] = useState<ScanState>("idle");

  const handleScan = () => {
    setState("scanning");
    setTimeout(() => setState("result"), 2200);
  };

  return (
    <div className="min-h-screen pt-16">
      <div className="container px-4 py-10 max-w-2xl mx-auto">
        {state === "idle" && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-3">AI Lens Scanner</h1>
            <p className="text-muted-foreground mb-10">Scan any product to instantly verify its sustainability credentials.</p>
            <div className="bg-card border-2 border-dashed border-primary/30 rounded-3xl p-12 mb-8">
              <div className="w-24 h-24 rounded-full bg-accent flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
                <Camera className="w-12 h-12 text-primary" />
              </div>
              <p className="text-muted-foreground mb-6">Point your camera at a product or scan its QR code</p>
              <Button size="lg" onClick={handleScan} className="gap-2 text-base px-8">
                <ScanLine className="w-5 h-5" /> Start Scan
              </Button>
            </div>
          </motion.div>
        )}

        {state === "scanning" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <div className="w-32 h-32 rounded-full border-4 border-primary/30 flex items-center justify-center mx-auto mb-8 relative">
              <div className="absolute inset-0 rounded-full border-4 border-t-primary animate-spin" />
              <ScanLine className="w-12 h-12 text-primary" />
            </div>
            <h2 className="text-xl font-display font-semibold mb-2">Analyzing Product…</h2>
            <p className="text-muted-foreground text-sm">AI is verifying materials, certifications & supply chain</p>
          </motion.div>
        )}

        {state === "result" && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="flex items-center gap-2 mb-6">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-primary">Blockchain Verified</span>
            </div>

            <div className="bg-card border rounded-2xl p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-display font-bold">{scanResult.name}</h2>
                  <p className="text-muted-foreground">{scanResult.artisan}</p>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                    <MapPin className="w-3.5 h-3.5" /> {scanResult.origin}
                  </div>
                </div>
                <EcoScoreRing score={scanResult.score} size={80} strokeWidth={5} />
              </div>

              <div className="grid grid-cols-2 gap-3 mt-6">
                <div className="bg-accent rounded-xl p-4">
                  <Droplets className="w-5 h-5 text-eco-ocean mb-2" />
                  <p className="text-xs text-muted-foreground">Carbon Footprint</p>
                  <p className="font-display font-bold">{scanResult.carbon}</p>
                </div>
                <div className="bg-accent rounded-xl p-4">
                  <Package className="w-5 h-5 text-eco-earth mb-2" />
                  <p className="text-xs text-muted-foreground">Materials</p>
                  <p className="font-display font-bold text-sm">{scanResult.materials[0]}</p>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="bg-card border rounded-2xl p-6 mb-6">
              <h3 className="font-display font-semibold mb-3">Certifications</h3>
              <div className="flex flex-wrap gap-2">
                {scanResult.certifications.map((c) => (
                  <span key={c} className="inline-flex items-center gap-1.5 bg-accent text-accent-foreground px-3 py-1.5 rounded-full text-sm font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 text-primary" /> {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Impact comparison */}
            <div className="bg-card border rounded-2xl p-6 mb-6">
              <h3 className="font-display font-semibold mb-4">Impact Comparison</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Conventional product</span>
                    <span className="font-medium">{scanResult.comparison.conventional}</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-destructive/60 rounded-full" style={{ width: "100%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">This product</span>
                    <span className="font-medium text-primary">{scanResult.comparison.thisProduct}</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "15%" }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-full bg-primary rounded-full"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <Zap className="w-4 h-4 text-eco-leaf" />
                  <span className="text-sm font-semibold text-eco-leaf">{scanResult.comparison.saved} less carbon</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button className="flex-1 gap-2" size="lg">
                <Leaf className="w-4 h-4" /> Add to Cart
              </Button>
              <Button variant="outline" size="lg" onClick={() => setState("idle")}>
                Scan Another
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
