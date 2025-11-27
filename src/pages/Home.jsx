import { useState } from "react";
import SearchBar from "../components/SearchBar";
import PokemonCard from "../components/pokemonCard";
import TeamSlot from "../components/TeamSlot";
import { getPokemon } from "../Api/pokeapi";

export default function Home() {
  const [pokemon, setPokemon] = useState(null);
  const [team, setTeam] = useState([]);

  async function handleSearch(name) {
    try {
      const data = await getPokemon(name);
      setPokemon(data);
    } catch {
      setPokemon(null);
      alert("No se encontró el Pokémon");
    }
  }

  function addToTeam(pkm) {
    if (team.length >= 6)
      return alert("El equipo está completo");

    setTeam([...team, pkm]);
  }

  function removeFromTeam(index) {
    setTeam(team.filter((_, i) => i !== index));
  }

  return (
    <div>
      <SearchBar onSearch={handleSearch} />

      {pokemon && <PokemonCard pokemon={pokemon} onAdd={addToTeam} />}

      <h2>Mi Equipo</h2>

      <div style={{ display: "flex", gap: "10px" }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <TeamSlot
            key={i}
            pkm={team[i]}
            onRemove={() => removeFromTeam(i)}
          />
        ))}
      </div>
    </div>
  );
}
