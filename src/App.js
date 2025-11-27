import PokemonList from "./PokemonList";

function App() {
  return (
    <div
      style={{
        background: "#6608c4ff",   // 💜 moradito suave
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <h1 style={{ textAlign: "center" }}>Pokédex</h1>
      <PokemonList />
    </div>
  );
}

export default App;
