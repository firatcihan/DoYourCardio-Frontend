"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Loader2, Plus, Pencil, Trash2, Shield } from "lucide-react";

interface Club {
  _id: string;
  name: string;
  description?: string;
  createdAt: string;
}

export default function AdminPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [clubs, setClubs] = useState<Club[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const isAdmin =
    (user?.publicMetadata as { role?: string } | undefined)?.role === "admin";

  useEffect(() => {
    if (isLoaded && !isAdmin) {
      router.replace("/");
      return;
    }
    if (isAdmin) {
      loadClubs();
    }
  }, [isLoaded, isAdmin, router]);

  const loadClubs = async () => {
    const res = await fetch("/api/clubs");
    if (res.ok) {
      setClubs(await res.json());
    }
    setLoading(false);
  };

  const handleSave = async () => {
    if (!name.trim()) return;
    setSaving(true);

    const payload = { name: name.trim(), description: description.trim() || undefined };
    let res: Response;

    if (editingId) {
      res = await fetch(`/api/clubs/${editingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } else {
      res = await fetch("/api/clubs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }

    if (!res.ok) {
      const msg = res.status === 409 ? "Bu isimde bir kulup zaten var." : "Islem basarisiz oldu.";
      toast.error(msg);
      setSaving(false);
      return;
    }

    toast.success(editingId ? "Kulup guncellendi." : "Kulup eklendi.");
    setName("");
    setDescription("");
    setEditingId(null);
    setSaving(false);
    loadClubs();
  };

  const handleEdit = (club: Club) => {
    setEditingId(club._id);
    setName(club.name);
    setDescription(club.description || "");
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/clubs/${id}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("Kulup silinemedi.");
      return;
    }
    toast.success("Kulup silindi.");
    loadClubs();
  };

  const handleCancel = () => {
    setEditingId(null);
    setName("");
    setDescription("");
  };

  if (!isLoaded || loading) {
    return (
      <div className="dark min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!isAdmin) return null;

  return (
    <div className="dark min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-2xl space-y-6">
        <div className="flex items-center gap-3">
          <Shield className="w-6 h-6 text-primary" />
          <h1 className="text-2xl font-bold">Admin Paneli</h1>
        </div>

        {/* Add / Edit Club */}
        <Card>
          <CardHeader>
            <CardTitle>
              {editingId ? "Kulübü Düzenle" : "Yeni Kulüp Ekle"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <input
              type="text"
              placeholder="Kulüp adı"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground"
            />
            <input
              type="text"
              placeholder="Açıklama (opsiyonel)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground"
            />
            <div className="flex gap-2">
              <Button onClick={handleSave} disabled={!name.trim() || saving}>
                {saving ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : editingId ? (
                  <>
                    <Pencil className="w-4 h-4 mr-2" />
                    Güncelle
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 mr-2" />
                    Ekle
                  </>
                )}
              </Button>
              {editingId && (
                <Button variant="outline" onClick={handleCancel}>
                  Vazgeç
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Club List */}
        <Card>
          <CardHeader>
            <CardTitle>Kulüpler ({clubs.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {clubs.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                Henüz kulüp yok.
              </p>
            ) : (
              clubs.map((club) => (
                <div
                  key={club._id}
                  className="flex items-center justify-between p-3 rounded-lg border border-border"
                >
                  <div>
                    <div className="font-medium">{club.name}</div>
                    {club.description && (
                      <div className="text-sm text-muted-foreground">
                        {club.description}
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(club)}
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(club._id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Button variant="outline" onClick={() => router.push("/")}>
          Ana Sayfaya Dön
        </Button>
      </div>
    </div>
  );
}
