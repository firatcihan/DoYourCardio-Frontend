"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Loader2, CheckCircle } from "lucide-react";

interface Club {
  _id: string;
  name: string;
  description?: string;
}

export default function OnboardingPage() {
  const router = useRouter();
  const { user } = useUser();
  const [clubs, setClubs] = useState<Club[]>([]);
  const [selectedClub, setSelectedClub] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // Check if already registered
    fetch("/api/members/me")
      .then((res) => {
        if (res.ok) {
          // Cookie is set server-side by /api/members/me
          router.replace("/");
          return;
        }
        // Not registered, load clubs
        return fetch("/api/clubs")
          .then((r) => r.json())
          .then((data) => setClubs(data))
          .finally(() => setLoading(false));
      })
      .catch(() => setLoading(false));
  }, [router]);

  const handleSubmit = async () => {
    if (!selectedClub || !user) return;
    setSubmitting(true);

    const res = await fetch("/api/members/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clubId: selectedClub,
        displayName:
          user.fullName || user.firstName || user.username || "Kullanıcı",
        avatarUrl: user.imageUrl || undefined,
      }),
    });

    if (res.ok) {
      // Cookie is set server-side by /api/members/register
      router.replace("/");
    } else {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="dark min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="dark min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold">DoYourCardio</h1>
          <p className="text-muted-foreground">
            Başlamak için bir kulüp seçin
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Kulüp Seçimi
            </CardTitle>
            <CardDescription>
              Hangi kulüp adına yarışmak istiyorsunuz?
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {clubs.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                Henüz kulüp oluşturulmamış. Lütfen admin ile iletişime geçin.
              </p>
            ) : (
              <>
                {clubs.map((club) => (
                  <button
                    key={club._id}
                    onClick={() => setSelectedClub(club._id)}
                    className={`w-full text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                      selectedClub === club._id
                        ? "border-primary bg-primary/10"
                        : "border-border hover:bg-accent/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{club.name}</div>
                        {club.description && (
                          <div className="text-sm text-muted-foreground mt-1">
                            {club.description}
                          </div>
                        )}
                      </div>
                      {selectedClub === club._id && (
                        <CheckCircle className="w-5 h-5 text-primary" />
                      )}
                    </div>
                  </button>
                ))}

                <Button
                  onClick={handleSubmit}
                  disabled={!selectedClub || submitting}
                  className="w-full mt-4"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Kaydediliyor...
                    </>
                  ) : (
                    "Başla"
                  )}
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
