import { useState, useMemo } from "react";
import { MovieCard } from "./MovieCard";

export function LanguageBrowsePage() {
  const [preferenceFilter, setPreferenceFilter] = useState("all");
  const [languageFilter, setLanguageFilter] = useState("all");
  const [sortBy, setSortBy] = useState("suggestions");

  // Dados de exemplo de filmes/séries com idiomas
  const allContent = [
    { id: 1, title: "Stranger Things", type: "tv", language: "Inglês", year: 2024, rating: 9.0, poster: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg" },
    { id: 2, title: "Narcos", type: "tv", language: "Espanhol", year: 2023, rating: 8.8, poster: "https://image.tmdb.org/t/p/w500/rTmal9fDbwh5F0waol2hq35U4ah.jpg" },
    { id: 3, title: "Breaking Bad", type: "tv", language: "Inglês", year: 2023, rating: 9.5, poster: "https://image.tmdb.org/t/p/w500/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg" },
    { id: 4, title: "La Casa de Papel", type: "tv", language: "Espanhol", year: 2023, rating: 8.3, poster: "https://image.tmdb.org/t/p/w500/MoEKaPFHABtA1xKoOteirGaHl1.jpg" },
    { id: 5, title: "Lupin", type: "tv", language: "Francês", year: 2024, rating: 7.5, poster: "https://image.tmdb.org/t/p/w500/sgxawbFB5Vi5OkPWmvLFJNdm93i.jpg" },
    { id: 6, title: "Alice in Borderland", type: "tv", language: "Japonês", year: 2024, rating: 7.8, poster: "https://image.tmdb.org/t/p/w500/nWT0ngQmNuxH5rEcKs4YfgYUd40.jpg" },
    { id: 7, title: "Dark", type: "tv", language: "Alemão", year: 2023, rating: 8.7, poster: "https://image.tmdb.org/t/p/w500/56v2KjBlU4XaOv9rVYEQypROD7P.jpg" },
    { id: 8, title: "Squid Game", type: "tv", language: "Coreano", year: 2024, rating: 8.0, poster: "https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg" },
    { id: 9, title: "The Rookie", type: "tv", language: "Inglês", year: 2023, rating: 8.1, poster: "https://image.tmdb.org/t/p/w500/wbeqBUFydztHDQ4PPdidEXKx5uG.jpg" },
    { id: 10, title: "O Mecanismo", type: "tv", language: "Português", year: 2023, rating: 7.6, poster: "https://image.tmdb.org/t/p/w500/4jW3cHV5OrACSPjSYGu4pDMrRh8.jpg" },
    { id: 11, title: "Um Relâmpago", type: "movie", language: "Coreano", year: 2024, rating: 7.4, poster: "https://image.tmdb.org/t/p/w500/eYWaCi05hQPHJScCFr63BY0LDzE.jpg" },
    { id: 12, title: "Suits", type: "tv", language: "Inglês", year: 2023, rating: 8.5, poster: "https://image.tmdb.org/t/p/w500/vQiryp6LioFxQThywxbC6TuoDjy.jpg" },
    { id: 13, title: "Elite", type: "tv", language: "Espanhol", year: 2024, rating: 7.5, poster: "https://image.tmdb.org/t/p/w500/3NTAbAiao4JLzFQw6YxP1YZppM8.jpg" },
    { id: 14, title: "Suburra", type: "tv", language: "Italiano", year: 2023, rating: 7.7, poster: "https://image.tmdb.org/t/p/w500/4VmDLmoFTJUTSNe4PR5fMN5hR1h.jpg" },
    { id: 15, title: "Resident Evil", type: "tv", language: "Inglês", year: 2024, rating: 7.2, poster: "https://image.tmdb.org/t/p/w500/aXGlvZBq3RYR9JKpBNYVS82ALNR.jpg" },
    { id: 16, title: "Valeria", type: "tv", language: "Espanhol", year: 2023, rating: 7.0, poster: "https://image.tmdb.org/t/p/w500/62QhTDLJbVW2XKPRuW0UkxBB1hv.jpg" },
  ];

  // Filtrar conteúdo
  const filteredContent = useMemo(() => {
    let content = [...allContent];

    // Filtrar por idioma
    if (languageFilter !== "all") {
      content = content.filter(item => item.language === languageFilter);
    }

    // Ordenar
    if (sortBy === "year") {
      content.sort((a, b) => b.year - a.year);
    } else if (sortBy === "a-z") {
      content.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "z-a") {
      content.sort((a, b) => b.title.localeCompare(a.title));
    } else {
      // Sugestões (ordenar por rating)
      content.sort((a, b) => b.rating - a.rating);
    }

    return content;
  }, [languageFilter, sortBy]);

  return (
    <div className="min-h-screen bg-[#141414] text-white pt-20 pb-20">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        {/* Título */}
        <h1 className="text-4xl mb-8">Navegar por idiomas</h1>

        {/* Filtros */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          {/* Dropdown 1: Selecione suas preferências */}
          <div className="flex-1">
            <select
              value={preferenceFilter}
              onChange={(e) => setPreferenceFilter(e.target.value)}
              className="w-full bg-black border border-white/30 text-white px-4 py-3 rounded appearance-none cursor-pointer hover:border-white/60 transition-colors [&>option]:bg-black [&>option]:text-white"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='white' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 1rem center',
              }}
            >
              <option value="all" className="bg-black text-white">Selecione suas preferências</option>
              <option value="original" className="bg-black text-white">Idioma original</option>
              <option value="dub" className="bg-black text-white">Dublagem</option>
              <option value="sub" className="bg-black text-white">Legendas</option>
              <optgroup label="Plataformas de Streaming" className="bg-black text-white">
                <option value="netflix" className="bg-black text-white">Netflix</option>
                <option value="prime" className="bg-black text-white">Amazon Prime Video</option>
                <option value="disney" className="bg-black text-white">Disney+</option>
                <option value="hbo" className="bg-black text-white">HBO Max</option>
                <option value="apple" className="bg-black text-white">Apple TV+</option>
                <option value="paramount" className="bg-black text-white">Paramount+</option>
                <option value="star" className="bg-black text-white">Star+</option>
                <option value="globoplay" className="bg-black text-white">Globoplay</option>
              </optgroup>
            </select>
          </div>

          {/* Dropdown 2: Idioma */}
          <div className="flex-1">
            <select
              value={languageFilter}
              onChange={(e) => setLanguageFilter(e.target.value)}
              className="w-full bg-black border border-white/30 text-white px-4 py-3 rounded appearance-none cursor-pointer hover:border-white/60 transition-colors [&>option]:bg-black [&>option]:text-white"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='white' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 1rem center',
              }}
            >
              <option value="all" className="bg-black text-white">Idioma original</option>
              <option value="Alemão" className="bg-black text-white">Alemão</option>
              <option value="Árabe" className="bg-black text-white">Árabe</option>
              <option value="Coreano" className="bg-black text-white">Coreano</option>
              <option value="Dinamarquês" className="bg-black text-white">Dinamarquês</option>
              <option value="Em neerlandês (Bélgica)" className="bg-black text-white">Em neerlandês (Bélgica)</option>
              <option value="Espanhol" className="bg-black text-white">Espanhol</option>
              <option value="Filipino" className="bg-black text-white">Filipino</option>
              <option value="Francês" className="bg-black text-white">Francês</option>
              <option value="Hebraico" className="bg-black text-white">Hebraico</option>
              <option value="Hindi" className="bg-black text-white">Hindi</option>
              <option value="Holandês" className="bg-black text-white">Holandês</option>
              <option value="Indonésio" className="bg-black text-white">Indonésio</option>
              <option value="Inglês" className="bg-black text-white">Inglês</option>
              <option value="Italiano" className="bg-black text-white">Italiano</option>
              <option value="Japonês" className="bg-black text-white">Japonês</option>
              <option value="Malaisia" className="bg-black text-white">Malaisia</option>
              <option value="Português" className="bg-black text-white">Português</option>
            </select>
          </div>

          {/* Dropdown 3: Ordenar por */}
          <div className="flex-1">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-black border border-white/30 text-white px-4 py-3 rounded appearance-none cursor-pointer hover:border-white/60 transition-colors [&>option]:bg-black [&>option]:text-white"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='white' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 1rem center',
              }}
            >
              <option value="suggestions" className="bg-black text-white">Sugestões para você</option>
              <option value="year" className="bg-black text-white">Ano de estreia</option>
              <option value="a-z" className="bg-black text-white">A-Z</option>
              <option value="z-a" className="bg-black text-white">Z-A</option>
            </select>
          </div>
        </div>

        {/* Grid de Conteúdo */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {filteredContent.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/${item.type}/${item.id}`)}
              className="cursor-pointer group"
            >
              <div className="aspect-[2/3] rounded-md overflow-hidden relative bg-zinc-800">
                <img
                  src={item.poster}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                />
                {/* Badge de novo (exemplo) */}
                {item.year === 2024 && (
                  <div className="absolute top-0 left-0 bg-[#E50914] text-white text-xs font-bold px-2 py-1 m-2 rounded">
                    Nova temporada
                  </div>
                )}
              </div>
              <div className="mt-2">
                <h3 className="text-sm line-clamp-1 group-hover:text-white/80">
                  {item.title}
                </h3>
                <p className="text-xs text-white/60 mt-1">{item.language}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Mensagem se não houver resultados */}
        {filteredContent.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-white/60">
              Nenhum conteúdo encontrado com os filtros selecionados.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
