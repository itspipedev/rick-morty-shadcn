import { useState, useEffect } from "react";
import axios from "axios";
import { CharacterCard } from "./components/CharacterCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Pagination } from "@/components/ui/pagination";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

// Hook debounce
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}


function CharacterGrid({ characters, loading }) {
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  const gridClasses = `
    grid 
    grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 
    gap-6 sm:gap-8 lg:gap-10 
    justify-center
  `;

  if (loading) {
    return (
      <div className={gridClasses}>
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="flex flex-col space-y-3">
            <Skeleton className="h-[220px] w-full rounded-2xl bg-slate-800/80" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-[140px] bg-slate-800/80" />
              <Skeleton className="h-3 w-[100px] bg-slate-800/80" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!characters || characters.length === 0) {
    return (
      <p className="text-center text-slate-400 text-sm py-10">
        No se encontraron personajes.
      </p>
    );
  }

  return (
    <>
      {/* Grid principal */}
      <div className={gridClasses}>
        {characters.map((char) => (
          <div
            key={char.id}
            className="flex justify-center items-center transition-transform hover:scale-[1.03]"
            onClick={() => setSelectedCharacter(char)}
          >
            <CharacterCard character={char} />
          </div>
        ))}
      </div>

      
      <AnimatePresence>
        {selectedCharacter && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/70 backdrop-blur-md z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCharacter(null)}
            />
            <motion.div
              className="fixed inset-0 flex items-center justify-center z-50 p-4"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              <Card className="w-full max-w-md bg-slate-900/90 border-slate-800 shadow-lg rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-emerald-400">
                    {selectedCharacter.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <img
                    src={selectedCharacter.image}
                    alt={selectedCharacter.name}
                    className="rounded-xl mx-auto mb-4 border border-slate-700 shadow-lg"
                  />
                  <p className="text-slate-300 mb-2">
                    <strong>Estado:</strong> {selectedCharacter.status}
                  </p>
                  <p className="text-slate-300 mb-2">
                    <strong>Especie:</strong> {selectedCharacter.species}
                  </p>
                  <p className="text-slate-300 mb-2">
                    <strong>Ubicación:</strong> {selectedCharacter.location.name}
                  </p>
                  <p className="text-slate-300 mb-2">
                    <strong>Género:</strong> {selectedCharacter.gender}
                  </p>
                  <p className="text-slate-300 mb-2">
                    <strong>Origen:</strong> {selectedCharacter.origin.name}
                  </p>
                  <p className="text-slate-300 mb-2">
                    <strong>Episodios:</strong> {selectedCharacter.episode.length}
                  </p>

                  <button
                    className="mt-4 px-5 py-2 bg-emerald-500/80 hover:bg-emerald-600 
                               text-white font-semibold rounded-xl shadow-lg 
                               transition-all duration-200"
                    onClick={() => setSelectedCharacter(null)}
                  >
                    Cerrar
                  </button>
                </CardContent>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function App() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageInfo, setPageInfo] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await axios.get("https://rickandmortyapi.com/api/character", {
          params: {
            page: currentPage,
            name: debouncedSearchTerm || undefined,
            status: statusFilter || undefined,
          },
        });
        setCharacters(response.data.results || []);
        setPageInfo(response.data.info || {});
      } catch (error) {
        console.error("Error al cargar los personajes:", error);
        setCharacters([]);
        setPageInfo(null);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [currentPage, debouncedSearchTerm, statusFilter]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleStatusChange = (value) => {
    setStatusFilter(value === "all" ? "" : value);
    setCurrentPage(1);
  };

  return (
    <div
      className="min-h-screen w-full flex justify-center items-start py-12
                 bg-gradient-to-b from-black via-slate-950 to-black 
                 text-white font-sans"
    >
      <div className="w-full max-w-7xl mx-auto px-6">
        
        <h1 className="text-4xl sm:text-5xl font-extrabold text-center mb-12 tracking-tight">
          <span className="text-emerald-400">Rick & Morty</span>{" "}
        </h1>

        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-5 sm:gap-8 mb-14">
          <Input
            type="text"
            placeholder="Buscar personaje..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="h-12 w-full sm:w-[380px] rounded-2xl 
                       bg-slate-900/90 text-white text-base 
                       border border-slate-700 
                       placeholder:text-slate-400 
                       shadow-[0_0_25px_rgba(16,185,129,0.15)] 
                       focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/40 
                       transition-all"
          />

          <Select value={statusFilter || "all"} onValueChange={handleStatusChange}>
            <SelectTrigger
              className="h-12 w-full sm:w-[200px] rounded-2xl 
                         bg-slate-900/90 text-white text-base 
                         border border-slate-700 
                         shadow-[0_0_25px_rgba(16,185,129,0.15)]"
            >
              <SelectValue placeholder="Filtrar por estado" />
            </SelectTrigger>
            <SelectContent className="bg-slate-900/95 text-white border border-slate-700 rounded-2xl shadow-emerald-400/30">
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="alive">Vivo</SelectItem>
              <SelectItem value="dead">Muerto</SelectItem>
              <SelectItem value="unknown">Desconocido</SelectItem>
            </SelectContent>
          </Select>
        </div>

        
        <CharacterGrid characters={characters} loading={loading} />

        
        <div className="flex justify-center mt-12">
          <Pagination
            currentPage={currentPage}
            totalPages={pageInfo?.pages || 1}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
