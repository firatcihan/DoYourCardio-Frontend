"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Flame, Clock, TrendingUp, Loader2 } from "lucide-react";

interface Stats {
  totalDuration: number;
  totalCalories: number;
  totalDistance: number;
  sessionCount: number;
}

interface StatItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  subtitle?: string;
}

function StatItem({ icon, label, value, subtitle }: StatItemProps) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-lg bg-accent/50 border border-border">
      <div className="p-2 rounded-lg bg-primary/10">{icon}</div>
      <div className="flex-1">
        <div className="text-sm text-muted-foreground">{label}</div>
        <div className="text-2xl font-medium mt-1">{value}</div>
        {subtitle && (
          <div className="text-xs text-muted-foreground mt-1">{subtitle}</div>
        )}
      </div>
    </div>
  );
}

export function StatsOverview() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [period, setPeriod] = useState<"weekly" | "monthly">("weekly");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
    fetch(`/api/cardio/stats?period=${period}`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => setStats(data))
      .catch(() => {
        setStats(null);
        setError(true);
      })
      .finally(() => setLoading(false));
  }, [period]);

  const periodLabel = period === "weekly" ? "Bu hafta" : "Bu ay";

  const formatDuration = (minutes: number) => {
    if (minutes >= 60) {
      return `${(minutes / 60).toFixed(1)} saat`;
    }
    return `${minutes} dk`;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Istatistiklerim</CardTitle>
          <div className="flex gap-1 rounded-lg border border-border p-1">
            <button
              onClick={() => setPeriod("weekly")}
              className={`px-3 py-1 rounded text-sm transition-colors cursor-pointer ${
                period === "weekly"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Hafta
            </button>
            <button
              onClick={() => setPeriod("monthly")}
              className={`px-3 py-1 rounded text-sm transition-colors cursor-pointer ${
                period === "monthly"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Ay
            </button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
          </div>
        ) : error ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            Istatistikler yuklenemedi.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <StatItem
              icon={<Activity className="w-5 h-5 text-primary" />}
              label="Toplam Mesafe"
              value={`${(stats?.totalDistance ?? 0).toFixed(1)} km`}
              subtitle={periodLabel}
            />
            <StatItem
              icon={<Flame className="w-5 h-5 text-orange-500" />}
              label="Yakilan Kalori"
              value={(stats?.totalCalories ?? 0).toLocaleString("tr-TR")}
              subtitle={periodLabel}
            />
            <StatItem
              icon={<Clock className="w-5 h-5 text-blue-500" />}
              label="Toplam Sure"
              value={formatDuration(stats?.totalDuration ?? 0)}
              subtitle={periodLabel}
            />
            <StatItem
              icon={<TrendingUp className="w-5 h-5 text-green-500" />}
              label="Antrenman Sayisi"
              value={String(stats?.sessionCount ?? 0)}
              subtitle={periodLabel}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
