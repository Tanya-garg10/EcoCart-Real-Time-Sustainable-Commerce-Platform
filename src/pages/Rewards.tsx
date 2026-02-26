import { motion } from "framer-motion";
import { Award, Gift, TreePine, Heart, ShoppingBag, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const rewards = [
  { name: "10% Off Next Purchase", points: 200, icon: ShoppingBag, available: true },
  { name: "Plant a Tree", points: 500, icon: TreePine, available: true },
  { name: "Donate to Green NGO", points: 300, icon: Heart, available: true },
  { name: "Exclusive Eco-Product Box", points: 1000, icon: Gift, available: false },
];

const tiers = [
  { name: "Seedling", min: 0, max: 500, color: "bg-muted" },
  { name: "Sprout", min: 500, max: 1500, color: "bg-eco-leaf" },
  { name: "Guardian", min: 1500, max: 5000, color: "bg-primary" },
  { name: "Champion", min: 5000, max: 10000, color: "bg-eco-moss" },
];

const currentPoints = 1250;
const currentTier = tiers.find((t) => currentPoints >= t.min && currentPoints < t.max) || tiers[1];
const nextTier = tiers[tiers.indexOf(currentTier) + 1];
const tierProgress = nextTier
  ? ((currentPoints - currentTier.min) / (nextTier.min - currentTier.min)) * 100
  : 100;

export default function Rewards() {
  return (
    <div className="min-h-screen pt-16">
      <div className="container px-4 py-10 max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">EcoPoints Rewards</h1>
          <p className="text-muted-foreground">Earn points for sustainable actions, redeem for real impact.</p>
        </div>

        {/* Points balance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="eco-gradient rounded-2xl p-8 text-center mb-8"
        >
          <Award className="w-10 h-10 text-primary-foreground/80 mx-auto mb-3" />
          <p className="text-primary-foreground/70 text-sm mb-1">Your Balance</p>
          <p className="text-5xl font-display font-bold text-primary-foreground">{currentPoints.toLocaleString()}</p>
          <p className="text-primary-foreground/70 text-sm mt-1">EcoPoints</p>
        </motion.div>

        {/* Tier progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card border rounded-2xl p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-secondary" />
              <span className="font-display font-semibold">{currentTier.name}</span>
            </div>
            {nextTier && (
              <span className="text-sm text-muted-foreground">
                {nextTier.min - currentPoints} pts to {nextTier.name}
              </span>
            )}
          </div>
          <Progress value={tierProgress} className="h-3" />
          <div className="flex justify-between mt-2">
            {tiers.map((t) => (
              <span
                key={t.name}
                className={`text-xs font-medium ${
                  currentPoints >= t.min ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {t.name}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Redeem */}
        <h2 className="text-xl font-display font-semibold mb-4">Redeem Rewards</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {rewards.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.05 }}
              className={`bg-card border rounded-2xl p-5 eco-card-hover ${
                !r.available ? "opacity-60" : ""
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-accent flex items-center justify-center shrink-0">
                  <r.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm">{r.name}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{r.points} EcoPoints</p>
                </div>
              </div>
              <Button
                size="sm"
                className="w-full mt-4 gap-1"
                disabled={!r.available || currentPoints < r.points}
              >
                Redeem <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </motion.div>
          ))}
        </div>

        {/* How to earn */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card border rounded-2xl p-6"
        >
          <h3 className="font-display font-semibold mb-4">How to Earn EcoPoints</h3>
          <div className="space-y-3">
            {[
              { action: "Buy a verified eco-product", pts: "20–50 pts" },
              { action: "Return packaging for recycling", pts: "15–25 pts" },
              { action: "Scan & verify a product", pts: "5–10 pts" },
              { action: "Support a local artisan", pts: "25–40 pts" },
              { action: "Share your impact report", pts: "10 pts" },
            ].map((e) => (
              <div key={e.action} className="flex items-center justify-between py-2 border-b last:border-0">
                <span className="text-sm">{e.action}</span>
                <span className="text-sm font-semibold text-primary">{e.pts}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
