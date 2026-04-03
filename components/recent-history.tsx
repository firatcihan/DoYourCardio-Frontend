"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Zap, TrendingUp } from "lucide-react";

interface CardioSession {
  id: string;
  date: string;
  duration: number;
  distance: number;
  calories: number;
  pace: number;
  type: string;
}

const mockHistory: CardioSession[] = [
  { id: "1", date: "2026-04-02", duration: 45, distance: 7.2, calories: 480, pace: 9.6, type: "Kosu Bandi" },
  { id: "2", date: "2026-04-01", duration: 30, distance: 5.1, calories: 320, pace: 10.2, type: "Kosu Bandi" },
  { id: "3", date: "2026-03-30", duration: 35, distance: 8.3, calories: 290, pace: 14.2, type: "Bisiklet" },
  { id: "4", date: "2026-03-28", duration: 40, distance: 6.8, calories: 420, pace: 10.2, type: "Kosu Bandi" },
  { id: "5", date: "2026-03-27", duration: 25, distance: 3.9, calories: 250, pace: 9.4, type: "Kosu Bandi" },
  { id: "6", date: "2026-03-25", duration: 50, distance: 9.5, calories: 520, pace: 11.4, type: "Bisiklet" },
];

export function RecentHistory() {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Bugun";
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Dun";
    } else {
      return date.toLocaleDateString("tr-TR", {
        day: "numeric",
        month: "short",
      });
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Gecmis Antrenmanlar</CardTitle>
        <CardDescription>Son kardiyo seanslariniz</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-3">
            {mockHistory.map((session) => (
              <div
                key={session.id}
                className="p-4 rounded-lg border border-border bg-card hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">
                      {formatDate(session.date)}
                    </span>
                  </div>
                  <Badge variant="outline">{session.type}</Badge>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span>{session.duration} dk</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span>{session.distance} km</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Zap className="w-4 h-4 text-muted-foreground" />
                    <span>{session.calories} kal</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <TrendingUp className="w-4 h-4 text-muted-foreground" />
                    <span>{session.pace} km/s</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
