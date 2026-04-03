import { UploadCard } from "@/components/upload-card";
import { Leaderboard } from "@/components/leaderboard";
import { StatsOverview } from "@/components/stats-overview";
import { RecentHistory } from "@/components/recent-history";
import { ClubSelector } from "@/components/club-selector";
import { Activity } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";

export default function Home() {
  return (
    <div className="dark min-h-screen bg-background">
      <Toaster />

      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Activity className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">CardioTracker</h1>
              <p className="text-sm text-muted-foreground">
                Kardiyonu takip et, kulubunle yaris
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sol Kolon */}
          <div className="lg:col-span-2 space-y-6">
            <UploadCard />
            <StatsOverview />
            <Leaderboard />
          </div>

          {/* Sag Kolon */}
          <div className="space-y-6">
            <ClubSelector />
            <RecentHistory />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-12 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>2026 CardioTracker - Kardiyonu takip et, hedeflerine ulas</p>
        </div>
      </footer>
    </div>
  );
}
