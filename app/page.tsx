import { UploadCard } from "@/components/upload-card";
import { Leaderboard } from "@/components/leaderboard";
import { StatsOverview } from "@/components/stats-overview";
import { RecentHistory } from "@/components/recent-history";
import { ClubSelector } from "@/components/club-selector";
import { LoginPrompt } from "@/components/login-prompt";
import { LogIn } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { Show, SignInButton, UserButton } from "@clerk/nextjs";

export default function Home() {
  return (
    <div className="dark min-h-screen bg-background">
      <Toaster />

      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* <div className="p-2 rounded-lg bg-primary/10">
                <Activity className="w-6 h-6 text-primary" />
              </div> */}
              <div>
                <h1 className="text-2xl font-bold">DoYourCardio</h1>
                <p className="text-sm text-muted-foreground">
                  Kardiyonu takip et, kulubunle yaris
                </p>
              </div>
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center gap-3">
              <Show when="signed-out">
                <SignInButton mode="modal">
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-black font-medium text-sm hover:bg-gray-100 transition-colors cursor-pointer">
                    <div className="flex items-center gap-2">
                      <LogIn className="w-4 h-4" />
                      Giris Yap
                    </div>
                  </button>
                </SignInButton>
              </Show>
              <Show when="signed-in">
                <UserButton
                  appearance={{
                    elements: {
                      avatarBox: "w-9 h-9",
                    },
                  }}
                />
              </Show>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Mobil - Login Prompt en üstte */}
          <div className="lg:hidden">
            <Show when="signed-out">
              <LoginPrompt />
            </Show>
          </div>

          {/* Sol Kolon */}
          <div className="lg:col-span-2 space-y-6">
            <UploadCard />
            <Show when="signed-in">
              <StatsOverview />
            </Show>
            <Leaderboard />
          </div>

          {/* Sag Kolon */}
          <div className="space-y-6">
            <Show when="signed-out">
              <div className="hidden lg:block">
                <LoginPrompt />
              </div>
            </Show>
            <Show when="signed-in">
              <ClubSelector />
              <RecentHistory />
            </Show>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-12 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>2026 DoYourCardio - Kardiyonu takip et, hedeflerine ulas</p>
        </div>
      </footer>
    </div>
  );
}
