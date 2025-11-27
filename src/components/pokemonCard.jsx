export default function PokemonCard({ pokemon, onAdd }) {
  return (
    <div className="pokemon-card">
      <img src={pokemon.sprites.front_default} alt={pokemon.name} />
      <h2>{pokemon.name}</h2>
      <p>Tipo: {pokemon.types.map(t => t.type.name).join(", ")}</p>

      <button onClick={() => onAdd(pokemon)}>Agregar al equipo</button>
    </div>
  );
}
