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

export function UploadCard() {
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

  const handleUpload = async (_file: File) => {
    setIsUploading(true);

    // AI isleme simulasyonu
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock AI sonuclari
    const mockData = {
      duration: Math.floor(Math.random() * 30 + 15),
      distance: (Math.random() * 5 + 2).toFixed(2),
      calories: Math.floor(Math.random() * 300 + 200),
    };

    setIsUploading(false);
    toast.success(
      `Kardiyo kaydedildi! ${mockData.duration} dk, ${mockData.distance} km, ${mockData.calories} kal`
    );

    setTimeout(() => {
      setPreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }, 3000);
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
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
