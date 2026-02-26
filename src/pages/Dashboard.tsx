import { motion } from "framer-motion";
import { TreePine, Recycle, Leaf, Droplets, TrendingUp, Award, Loader2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, AreaChart, Area } from "recharts";
import { usePathwayQuery } from "@/hooks/usePathway";

const impactIcons = {
  co2_reduced: Leaf,
  trees_equivalent: TreePine,
  waste_diverted: Recycle,
  water_saved: Droplets,
};

const impactColors = {
  co2_reduced: "text-primary",
  trees_equivalent: "text-eco-leaf",
  waste_diverted: "text-eco-ocean",
  water_saved: "text-eco-ocean",
};

const impactLabels = {
  co2_reduced: "CO₂ Reduced",
  trees_equivalent: "Trees Equivalent",
  waste_diverted: "Waste Diverted",
  water_saved: "Water Saved",
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.4, ease: "easeOut" as const },
  }),
};

export default function Dashboard() {
  // Fetch dashboard stats from backend - Dynamic data!
  const { data: dashboardData, isLoading, error } = usePathwayQuery<any>('/api/dashboard/stats', {
    refetchInterval: 3000, // Auto-refresh every 3 seconds
  });

  const stats = dashboardData?.data;

  if (isLoading) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading your eco-impact...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-destructive/10 text-destructive px-6 py-4 rounded-lg inline-block">
            Error loading dashboard: {error.message}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16">
      <div className="container px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
            Your Eco-Impact
            <span className="ml-3 text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
              Live Data
            </span>
          </h1>
          <p className="text-muted-foreground">Track your sustainability contributions in real-time.</p>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats && Object.entries(stats.impact).map(([key, data]: [string, any], i) => {
            const Icon = impactIcons[key as keyof typeof impactIcons];
            const color = impactColors[key as keyof typeof impactColors];
            const label = impactLabels[key as keyof typeof impactLabels];

            return (
              <motion.div
                key={key}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={i}
                className="bg-card border rounded-2xl p-5 eco-card-hover"
              >
                <Icon className={`w-6 h-6 ${color} mb-3`} />
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="text-2xl font-display font-bold mt-1">{data.value}</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="w-3.5 h-3.5 text-eco-leaf" />
                  <span className="text-xs text-eco-leaf font-medium">{data.change}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* CO2 Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card border rounded-2xl p-6"
          >
            <h3 className="font-display font-semibold mb-1">CO₂ Reduction Over Time</h3>
            <p className="text-sm text-muted-foreground mb-6">Monthly carbon savings (kg)</p>
            {stats && (
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={stats.monthly_co2}>
                  <defs>
                    <linearGradient id="co2Gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(152, 60%, 36%)" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="hsl(152, 60%, 36%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(150, 10%, 45%)" }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(150, 10%, 45%)" }} />
                  <Tooltip
                    contentStyle={{ background: "hsl(0, 0%, 100%)", border: "1px solid hsl(140, 15%, 88%)", borderRadius: "12px", fontSize: 13 }}
                  />
                  <Area type="monotone" dataKey="co2" stroke="hsl(152, 60%, 36%)" strokeWidth={2.5} fill="url(#co2Gradient)" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </motion.div>

          {/* EcoPoints chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card border rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-display font-semibold">EcoPoints This Week</h3>
              {stats && (
                <div className="flex items-center gap-1 text-sm font-semibold text-primary">
                  <Award className="w-4 h-4" /> {stats.total_points} pts
                </div>
              )}
            </div>
            <p className="text-sm text-muted-foreground mb-6">Daily point earnings</p>
            {stats && (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={stats.weekly_points}>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(150, 10%, 45%)" }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(150, 10%, 45%)" }} />
                  <Tooltip
                    contentStyle={{ background: "hsl(0, 0%, 100%)", border: "1px solid hsl(140, 15%, 88%)", borderRadius: "12px", fontSize: 13 }}
                  />
                  <Bar dataKey="pts" fill="hsl(152, 60%, 36%)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </motion.div>
        </div>

        {/* Recent activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-card border rounded-2xl p-6 mt-6"
        >
          <h3 className="font-display font-semibold mb-4">Recent Sustainable Actions</h3>
          <div className="space-y-3">
            {stats && stats.recent_activities.map((a: any, i: number) => (
              <div key={i} className="flex items-center gap-4 py-3 border-b last:border-0">
                <span className="text-2xl">{a.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{a.action}</p>
                  <p className="text-xs text-muted-foreground">{a.time}</p>
                </div>
                <span className="text-sm font-semibold text-primary whitespace-nowrap">{a.pts}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
