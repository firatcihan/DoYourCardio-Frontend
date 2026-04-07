"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Loader2 } from "lucide-react";

interface MemberInfo {
  clubId: {
    _id: string;
    name: string;
    description?: string;
  };
}

export function ClubSelector() {
  const [member, setMember] = useState<MemberInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/members/me")
      .then((res) => {
        if (res.ok) return res.json();
        return null;
      })
      .then((data) => setMember(data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="w-5 h-5" />
          Kulubum
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex justify-center py-4">
            <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
          </div>
        ) : error ? (
          <p className="text-sm text-muted-foreground">
            Kulup bilgisi yuklenemedi.
          </p>
        ) : member?.clubId ? (
          <>
            <div className="text-lg font-medium">{member.clubId.name}</div>
            {member.clubId.description && (
              <p className="text-sm text-muted-foreground mt-1">
                {member.clubId.description}
              </p>
            )}
            <p className="text-sm text-muted-foreground mt-2">
              Kulubunuz adina yarisin ve liderlik tablosunda ilerleyin
            </p>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            Kulüp bilgisi bulunamadı.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
