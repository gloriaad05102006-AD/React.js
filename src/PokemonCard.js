import { useEffect, useState } from "react";
import PokemonCard from "./PokemonCard";
import PokemonModal from "./PokemonModal";

function PokemonList() {
  const [pokemons, setPokemons] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [search, setSearch] = useState("");

  const handleOpenModal = (pokemon) => {
    setSelectedPokemon(pokemon);
  };

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then((res) => res.json())
      .then(async (data) => {
        const detailedPokemons = await Promise.all(
          data.results.map(async (p) => {
            const res = await fetch(p.url);
            const info = await res.json();

            return {
              name: info.name,
              image: info.sprites.front_default,
              height: info.height,
              weight: info.weight,
              types: info.types.map((t) => t.type.name),

              // NUEVO: habilidades
              skills: info.abilities.map((a) => a.ability.name),
            };
          })
        );

        setPokemons(detailedPokemons);
      })
      .catch((error) => console.error(error));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>Pokédex</h2>

      {/* Buscador */}
      <input
        type="text"
        placeholder="Buscar Pokémon..."
        value={search}
        onChange={(e) => setSearch(e.target.value.toLowerCase())}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          marginTop: "10px",
          marginBottom: "20px",
          fontSize: "16px",
        }}
      />

      {/* ⭐ GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {pokemons
          .filter((p) => p.name.toLowerCase().includes(search))
          .map((p) => (
            <PokemonCard
              key={p.name}
              pokemon={p}
              onClick={() => handleOpenModal(p)}
            />
          ))}
      </div>

      {/* ⭐ MODAL */}
      <PokemonModal
        pokemon={selectedPokemon}
        onClose={() => setSelectedPokemon(null)}
      />
    </div>
  );
}

export default PokemonList;
