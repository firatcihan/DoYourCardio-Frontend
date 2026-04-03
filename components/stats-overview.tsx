import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Flame, Clock, TrendingUp } from "lucide-react";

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
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Istatistiklerim</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <StatItem
            icon={<Activity className="w-5 h-5 text-primary" />}
            label="Toplam Mesafe"
            value="87.4 km"
            subtitle="Bu ay"
          />
          <StatItem
            icon={<Flame className="w-5 h-5 text-orange-500" />}
            label="Yakilan Kalori"
            value="6,840"
            subtitle="Bu ay"
          />
          <StatItem
            icon={<Clock className="w-5 h-5 text-blue-500" />}
            label="Toplam Sure"
            value="12.5 saat"
            subtitle="Bu ay"
          />
          <StatItem
            icon={<TrendingUp className="w-5 h-5 text-green-500" />}
            label="Antrenman Sayisi"
            value="14"
            subtitle="Bu ay"
          />
        </div>
      </CardContent>
    </Card>
  );
}
