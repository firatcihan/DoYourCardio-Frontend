"use client";

import { useState, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Camera, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useAuth, SignInButton } from "@clerk/nextjs";

export function UploadCard() {
  const { isSignedIn } = useAuth();
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
        handleUpload(file);
      } else {
        toast.error("Lutfen bir gorsel dosyasi secin");
      }
    }
  };

  const handleUpload = async (file: File) => {
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("image", file);

      const res = await fetch("/api/cardio/analyze", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        if (res.status === 429) {
          toast.error("Günlük analiz limitinize ulaştınız (3/gün).");
        } else if (res.status === 422) {
          toast.error(
            "Görüntü okunamadı. Lütfen daha net bir fotoğraf yükleyin."
          );
        } else {
          toast.error("Bir hata oluştu, tekrar deneyin.");
        }
        return;
      }

      const data = await res.json();
      const parts = [];
      if (data.duration) parts.push(`${data.duration} dk`);
      if (data.distance) parts.push(`${data.distance} ${data.unit || "km"}`);
      if (data.calories) parts.push(`${data.calories} kal`);
      if (data.floors) parts.push(`${data.floors} kat`);

      toast.success(`Kardiyo kaydedildi! ${parts.join(", ")}`);
    } catch {
      toast.error("Bağlantı hatası, tekrar deneyin.");
    } finally {
      setIsUploading(false);
      setTimeout(() => {
        setPreview(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      }, 3000);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Camera className="w-5 h-5" />
          Kardiyo Yukle
        </CardTitle>
        <CardDescription>
          Kardiyo makinenizin ekran goruntusunu yukleyin
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {preview && (
            <div className="relative w-full h-48 rounded-lg overflow-hidden border-2 border-border">
              <img
                src={preview}
                alt="Onizleme"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="flex flex-col gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              id="cardio-upload"
            />
            {isSignedIn ? (
              <Button
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="w-full"
              >
                {isUploading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    AI ile Isleniyor...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4 mr-2" />
                    Fotograf Yukle
                  </>
                )}
              </Button>
            ) : (
              <SignInButton mode="modal">
                <Button className="w-full cursor-pointer">
                  <Upload className="w-4 h-4 mr-2" />
                  Fotograf Yukle
                </Button>
              </SignInButton>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
