import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import axios from "axios";

export function CharacterGrid({ characters }) {
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [episodes, setEpisodes] = useState([]);

  const [scrollY, setScrollY] = useState(0);
  const y = useMotionValue(0);
  const translateY = useTransform(y, [0, 200], [0, -50]); 

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  useEffect(() => {
    if (!selectedCharacter) return;

    const fetchEpisodes = async () => {
      try {
        const episodeUrls = selectedCharacter.episode;
        const episodePromises = episodeUrls.map((url) => axios.get(url));
        const responses = await Promise.all(episodePromises);
        const episodeNames = responses.map((res) => ({
          name: res.data.name,
          code: res.data.episode,
        }));
        setEpisodes(episodeNames);
      } catch (err) {
        console.error("Error cargando episodios:", err);
        setEpisodes([]);
      }
    };

    fetchEpisodes();
  }, [selectedCharacter]);

  return (
    <div className="min-h-screen w-full bg-black py-10 px-6 relative">
      <div
        className="
          grid gap-6
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
          xl:grid-cols-5
          justify-items-center
        "
      >
        {characters.map((character) => (
          <motion.div
            key={character.id}
            whileHover={{ scale: 1.05, translateY: -5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="cursor-pointer"
            onClick={() => {
              setSelectedCharacter(character);
              setEpisodes([]);
            }}
          >
            <Card className="w-[220px] sm:w-[240px] md:w-[260px] lg:w-[280px] bg-slate-950/90 border border-emerald-400/30 shadow-md hover:shadow-emerald-400/30 transition-all duration-300">
              <div className="aspect-[4/4] overflow-hidden bg-slate-900/60">
                <img
                  src={character.image}
                  alt={character.name}
                  className="object-cover w-full h-full transition-transform duration-500 hover:scale-110"
                  loading="lazy"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-emerald-300 line-clamp-1">
                  {character.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-center gap-2 flex-wrap">
                  <Badge
                    className={`${
                      character.status === "Alive"
                        ? "bg-emerald-500/80"
                        : character.status === "Dead"
                        ? "bg-red-500/80"
                        : "bg-slate-500/70"
                    } text-[10px] px-2 py-0.5 rounded-md`}
                  >
                    {character.status}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="border border-emerald-400/40 text-emerald-200 bg-emerald-400/5 text-[10px] px-2 py-0.5 rounded-md"
                  >
                    {character.species}
                  </Badge>
                </div>
                <p className="text-[12px] text-slate-400">
                  <span className="text-slate-400">Ubicación:</span>{" "}
                  <span className="text-emerald-200 font-medium">
                    {character.location?.name || "Desconocida"}
                  </span>
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedCharacter && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCharacter(null)}
            />

            
            <motion.div
              className="fixed inset-0 flex items-center justify-center z-50 p-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 250, damping: 22 }}
            >
              <Card className="w-full max-w-md bg-slate-900/95 border border-emerald-500/30 rounded-2xl shadow-2xl overflow-hidden relative">
                
                <motion.div
                  style={{ y: translateY }}
                  className="relative overflow-hidden"
                >
                  <motion.img
                    src={selectedCharacter.image}
                    alt={selectedCharacter.name}
                    className="w-full h-64 object-cover"
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                  />
                  <button
                    onClick={() => setSelectedCharacter(null)}
                    className="absolute top-3 right-3 bg-black/60 hover:bg-black/80 text-white rounded-full w-8 h-8 flex items-center justify-center text-lg"
                  >
                    ✕
                  </button>
                </motion.div>

                
                <CardHeader>
                  <CardTitle className="text-2xl text-emerald-400 text-center">
                    {selectedCharacter.name}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-3 text-sm max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-emerald-500/50">
                  <div className="flex justify-center gap-2 flex-wrap">
                    <Badge
                      className={`${
                        selectedCharacter.status === "Alive"
                          ? "bg-emerald-500/80"
                          : selectedCharacter.status === "Dead"
                          ? "bg-red-500/80"
                          : "bg-slate-500/70"
                      } text-[11px] px-2 py-0.5 rounded-md`}
                    >
                      {selectedCharacter.status}
                    </Badge>
                    <Badge
                      variant="outline"
                      className="border border-emerald-400/40 text-emerald-200 bg-emerald-400/5 text-[11px] px-2 py-0.5 rounded-md"
                    >
                      {selectedCharacter.species}
                    </Badge>
                  </div>

                  <p>
                    <span className="text-slate-400">Género:</span>{" "}
                    <span className="text-slate-100">{selectedCharacter.gender}</span>
                  </p>
                  <p>
                    <span className="text-slate-400">Ubicación:</span>{" "}
                    <span className="text-slate-100">
                      {selectedCharacter.location?.name || "Desconocida"}
                    </span>
                  </p>
                  <p>
                    <span className="text-slate-400">Origen:</span>{" "}
                    <span className="text-slate-100">
                      {selectedCharacter.origin?.name || "Desconocido"}
                    </span>
                  </p>

                  
                  <div className="border-t border-slate-700/50 pt-2">
                    <h4 className="text-emerald-300 text-sm mb-2 text-center">
                      Capítulos donde aparece:
                    </h4>

                    {episodes.length === 0 ? (
                      <p className="text-center text-slate-500 text-xs">
                        Cargando episodios...
                      </p>
                    ) : (
                      <ul className="text-slate-300 text-xs space-y-1">
                        {episodes.map((ep, index) => (
                          <motion.li
                            key={index}
                            className="bg-slate-800/50 rounded-md px-2 py-1 border border-slate-700/40"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.03 }}
                          >
                            <span className="text-emerald-400 font-medium">
                              {ep.code}:
                            </span>{" "}
                            {ep.name}
                          </motion.li>
                        ))}
                      </ul>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
