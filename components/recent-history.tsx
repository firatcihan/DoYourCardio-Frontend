"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, Zap, Loader2 } from "lucide-react";

interface CardioSession {
  _id: string;
  duration: number;
  calories: number;
  distance?: number;
  unit?: string;
  floors?: number;
  createdAt: string;
}

export function RecentHistory() {
  const [sessions, setSessions] = useState<CardioSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [error, setError] = useState(false);

  const loadSessions = (pageNum: number, append = false) => {
    setLoading(true);
    if (!append) setError(false);
    fetch(`/api/cardio/history?page=${pageNum}&limit=10`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        const newItems = data.items ?? [];
        if (append) {
          setSessions((prev) => [...prev, ...newItems]);
        } else {
          setSessions(newItems);
        }
        setHasMore(newItems.length === 10);
      })
      .catch(() => {
        if (!append) setError(true);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadSessions(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    loadSessions(nextPage, true);
  };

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
        {loading && sessions.length === 0 ? (
          <div className="flex justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
          </div>
        ) : error ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            Antrenman gecmisi yuklenemedi.
          </p>
        ) : sessions.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            Henüz antrenman kaydı yok.
          </p>
        ) : (
          <ScrollArea className="h-[400px] pr-4">
            <div className="space-y-3">
              {sessions.map((session) => (
                <div
                  key={session._id}
                  className="p-4 rounded-lg border border-border bg-card hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium">
                        {formatDate(session.createdAt)}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span>{session.duration} dk</span>
                    </div>
                    {session.distance != null && (
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span>
                          {session.distance} {session.unit || "km"}
                        </span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-sm">
                      <Zap className="w-4 h-4 text-muted-foreground" />
                      <span>{session.calories} kal</span>
                    </div>
                    {session.floors != null && (
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-muted-foreground">🏢</span>
                        <span>{session.floors} kat</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {hasMore && (
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={loadMore}
                  disabled={loading}
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    "Daha Fazla"
                  )}
                </Button>
              )}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
