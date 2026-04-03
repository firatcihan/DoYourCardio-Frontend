"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Users } from "lucide-react";

const clubs = ["Fitness Pro", "PowerGym", "BodyFit", "Iron Temple", "Flex Zone"];

export function ClubSelector() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="w-5 h-5" />
          Kulubum
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Select defaultValue="Fitness Pro">
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Kulup secin" />
          </SelectTrigger>
          <SelectContent>
            {clubs.map((club) => (
              <SelectItem key={club} value={club}>
                {club}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="text-sm text-muted-foreground mt-2">
          Kulubunuz adina yarisin ve liderlik tablosunda ilerleyin
        </p>
      </CardContent>
    </Card>
  );
}
