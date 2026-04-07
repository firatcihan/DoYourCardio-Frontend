"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Medal, Award, Loader2 } from "lucide-react";

interface IndividualEntry {
  userId: string;
  displayName: string;
  avatarUrl?: string;
  clubName: string;
  total: number;
  sessionCount: number;
}

interface ClubEntry {
  clubId: string;
  clubName: string;
  total: number;
  memberCount: number;
  sessionCount: number;
}

const metricLabels: Record<string, string> = {
  calories: "Kalori",
  distance: "Mesafe",
  duration: "Süre",
};

const metricUnits: Record<string, string> = {
  calories: "kal",
  distance: "km",
  duration: "dk",
};

export function Leaderboard() {
  const [individual, setIndividual] = useState<IndividualEntry[]>([]);
  const [clubs, setClubs] = useState<ClubEntry[]>([]);
  const [period, setPeriod] = useState<"weekly" | "monthly">("weekly");
  const [metric, setMetric] = useState<"calories" | "distance" | "duration">(
    "calories"
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
    fetch(`/api/members/leaderboard?period=${period}&metric=${metric}`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        setIndividual(data.individual || []);
        setClubs(data.clubs || []);
      })
      .catch(() => {
        setIndividual([]);
        setClubs([]);
        setError(true);
      })
      .finally(() => setLoading(false));
  }, [period, metric]);

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Award className="w-5 h-5 text-amber-700" />;
    return null;
  };

  const formatValue = (value: number) => {
    if (metric === "calories") return value.toLocaleString("tr-TR");
    if (metric === "distance") return value.toFixed(1);
    return String(Math.round(value));
  };

  const unit = metricUnits[metric];

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <CardTitle>Liderlik Tablosu</CardTitle>
            <CardDescription>
              En iyi performansları görün
            </CardDescription>
          </div>
          <div className="flex gap-2">
            {/* Period toggle */}
            <div className="flex gap-1 rounded-lg border border-border p-1">
              <button
                onClick={() => setPeriod("weekly")}
                className={`px-2 py-1 rounded text-xs transition-colors cursor-pointer ${
                  period === "weekly"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Hafta
              </button>
              <button
                onClick={() => setPeriod("monthly")}
                className={`px-2 py-1 rounded text-xs transition-colors cursor-pointer ${
                  period === "monthly"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Ay
              </button>
            </div>
            {/* Metric toggle */}
            <div className="flex gap-1 rounded-lg border border-border p-1">
              {(["calories", "distance", "duration"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMetric(m)}
                  className={`px-2 py-1 rounded text-xs transition-colors cursor-pointer ${
                    metric === m
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {metricLabels[m]}
                </button>
              ))}
            </div>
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
            Liderlik tablosu yuklenemedi.
          </p>
        ) : (
          <Tabs defaultValue="individual" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="individual">Bireysel</TabsTrigger>
              <TabsTrigger value="clubs">Kulupler</TabsTrigger>
            </TabsList>

            <TabsContent value="individual" className="space-y-2">
              {individual.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  Henüz veri yok.
                </p>
              ) : (
                individual.map((entry, index) => {
                  const rank = index + 1;
                  return (
                    <div
                      key={entry.userId}
                      className={`flex items-center justify-between p-3 rounded-lg border ${
                        rank <= 3
                          ? "bg-accent/50 border-primary/20"
                          : "bg-card border-border"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-8 h-8">
                          {getRankIcon(rank) || (
                            <span className="text-muted-foreground">
                              {rank}
                            </span>
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">
                              {entry.displayName}
                            </span>
                            {entry.clubName && (
                              <Badge variant="secondary" className="text-xs">
                                {entry.clubName}
                              </Badge>
                            )}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {entry.sessionCount} antrenman
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">
                          {formatValue(entry.total)} {unit}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </TabsContent>

            <TabsContent value="clubs" className="space-y-2">
              {clubs.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  Henüz veri yok.
                </p>
              ) : (
                clubs.map((club, index) => (
                  <div
                    key={club.clubId}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      index === 0
                        ? "bg-accent/50 border-primary/20"
                        : "bg-card border-border"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8">
                        {index === 0 ? (
                          <Trophy className="w-5 h-5 text-yellow-500" />
                        ) : (
                          <span className="text-muted-foreground">
                            {index + 1}
                          </span>
                        )}
                      </div>
                      <div>
                        <div className="font-medium">{club.clubName}</div>
                        <div className="text-sm text-muted-foreground">
                          {club.memberCount} uye
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">
                        {formatValue(club.total)} {unit}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {club.sessionCount} antrenman
                      </div>
                    </div>
                  </div>
                ))
              )}
            </TabsContent>
          </Tabs>
        )}
      </CardContent>
    </Card>
  );
}
