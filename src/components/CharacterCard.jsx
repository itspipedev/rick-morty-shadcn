"use client";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function CharacterCard({ character }) {
  const statusColor =
    character.status === "Alive"
      ? "bg-emerald-500/80"
      : character.status === "Dead"
      ? "bg-red-500/80"
      : "bg-gray-500/80";

  return (
    <Card className="overflow-hidden w-[180px] hover:scale-105 transition-transform duration-300 cursor-pointer">

      <div className="aspect-square overflow-hidden">
        <img
          src={character.image}
          alt={character.name}
          className="object-cover w-full h-full hover:scale-110 transition-transform duration-300"
        />
      </div>

      <CardHeader className="pb-0">
        <CardTitle className="text-sm font-semibold truncate">
          {character.name}
        </CardTitle>
      </CardHeader>

      <CardContent className="text-xs text-slate-400 space-y-2">
        <p className="truncate">
          <span className="font-medium text-slate-200">Ubicación:</span>{" "}
          {character.location?.name || "Desconocida"}
        </p>

        <div className="flex justify-center items-center gap-1">
          <Badge className={`${statusColor} text-white text-[10px] px-2 py-0.5`}>
            {character.status}
          </Badge>
          <Badge variant="outline" className="text-[10px] px-2 py-0.5">
            {character.species}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
