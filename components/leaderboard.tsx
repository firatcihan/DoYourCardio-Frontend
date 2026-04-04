"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Medal, Award } from "lucide-react";

interface LeaderboardEntry {
  rank: number;
  name: string;
  club: string;
  totalDistance: number;
  totalCalories: number;
  workouts: number;
}

const mockLeaderboard: LeaderboardEntry[] = [
  {
    rank: 1,
    name: "Ahmet Yilmaz",
    club: "Fitness Pro",
    totalDistance: 156.8,
    totalCalories: 12400,
    workouts: 24,
  },
  {
    rank: 2,
    name: "Ayse Demir",
    club: "Fitness Pro",
    totalDistance: 142.3,
    totalCalories: 11200,
    workouts: 22,
  },
  {
    rank: 3,
    name: "Mehmet Kaya",
    club: "PowerGym",
    totalDistance: 138.5,
    totalCalories: 10900,
    workouts: 21,
  },
  {
    rank: 4,
    name: "Zeynep Sahin",
    club: "Fitness Pro",
    totalDistance: 125.7,
    totalCalories: 9800,
    workouts: 19,
  },
  {
    rank: 5,
    name: "Can Ozturk",
    club: "BodyFit",
    totalDistance: 118.2,
    totalCalories: 9300,
    workouts: 18,
  },
  {
    rank: 6,
    name: "Selin Arslan",
    club: "PowerGym",
    totalDistance: 112.4,
    totalCalories: 8900,
    workouts: 17,
  },
  {
    rank: 7,
    name: "Burak Celik",
    club: "BodyFit",
    totalDistance: 105.9,
    totalCalories: 8400,
    workouts: 16,
  },
  {
    rank: 8,
    name: "Deniz Koc",
    club: "Fitness Pro",
    totalDistance: 98.3,
    totalCalories: 7800,
    workouts: 15,
  },
];

const clubStandings = [
  {
    club: "Fitness Pro",
    members: 45,
    totalDistance: 523.1,
    totalCalories: 41300,
    avgPerMember: 11.6,
  },
  {
    club: "PowerGym",
    members: 38,
    totalDistance: 445.7,
    totalCalories: 35200,
    avgPerMember: 11.7,
  },
  {
    club: "BodyFit",
    members: 32,
    totalDistance: 367.8,
    totalCalories: 29100,
    avgPerMember: 11.5,
  },
];

export function Leaderboard() {
  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Award className="w-5 h-5 text-amber-700" />;
    return null;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Liderlik Tablosu</CardTitle>
        <CardDescription>Bu ay en cok mesafe katedenleri gorun</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="individual" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="individual">Bireysel</TabsTrigger>
            <TabsTrigger value="clubs">Kulupler</TabsTrigger>
          </TabsList>

          <TabsContent value="individual" className="space-y-2">
            {mockLeaderboard.map((entry) => (
              <div
                key={entry.rank}
                className={`flex items-center justify-between p-3 rounded-lg border ${
                  entry.rank <= 3
                    ? "bg-accent/50 border-primary/20"
                    : "bg-card border-border"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8">
                    {getRankIcon(entry.rank) || (
                      <span className="text-muted-foreground">
                        {entry.rank}
                      </span>
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{entry.name}</span>
                      <Badge variant="secondary" className="text-xs">
                        {entry.club}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {entry.workouts} antrenman
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium">{entry.totalDistance} km</div>
                  <div className="text-sm text-muted-foreground">
                    {entry.totalCalories.toLocaleString("tr-TR")} kal
                  </div>
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="clubs" className="space-y-2">
            {clubStandings.map((club, index) => (
              <div
                key={club.club}
                className={`flex items-center justify-between p-4 rounded-lg border ${
                  index === 0
                    ? "bg-accent/50 border-primary/20"
                    : "bg-card border-border"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8">
                    {index === 0 && (
                      <Trophy className="w-5 h-5 text-yellow-500" />
                    )}
                    {index !== 0 && (
                      <span className="text-muted-foreground">{index + 1}</span>
                    )}
                  </div>
                  <div>
                    <div className="font-medium">{club.club}</div>
                    <div className="text-sm text-muted-foreground">
                      {club.members} uye
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium">{club.totalDistance} km</div>
                  <div className="text-sm text-muted-foreground">
                    Ortalama: {club.avgPerMember} km/uye
                  </div>
                </div>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
