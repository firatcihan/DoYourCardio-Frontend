"use client";

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Lock, LogIn, TrendingUp, Users, Trophy } from "lucide-react";
import { SignInButton } from "@clerk/nextjs";

export function LoginPrompt() {
  return (
    <Card className="w-full border-2 border-dashed border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lock className="w-5 h-5 text-muted-foreground" />
          Giriş Gerekli
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground text-sm">
          Bu özelliklere erişmek için giriş yapmanız gerekiyor.
        </p>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span>Kardiyolarınızı takip edin</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Users className="w-4 h-4 text-primary" />
            <span>Kulübünüz adına yarışın</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Trophy className="w-4 h-4 text-primary" />
            <span>Liderlik tablosunda ilerleyin</span>
          </div>
        </div>

        <SignInButton mode="modal">
          <Button className="w-full cursor-pointer">
            <span className="flex items-center gap-2">
              <LogIn className="w-4 h-4" />
              Giriş Yap / Kayıt Ol
            </span>
          </Button>
        </SignInButton>
      </CardContent>
    </Card>
  );
}
