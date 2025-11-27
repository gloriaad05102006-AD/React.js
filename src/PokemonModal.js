import { useEffect, useState } from "react";

function PokemonModal({ pokemon, onClose }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (pokemon) {
      setTimeout(() => setVisible(true), 10);
    }
  }, [pokemon]);

  if (!pokemon) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#FFF",
          borderRadius: "25px",
          padding: "25px",
          width: "330px",
          boxShadow: "0 0 20px #FFB7FF",
          transform: visible ? "scale(1)" : "scale(0.5)",
          opacity: visible ? 1 : 0,
          transition: "all .25s ease",
          textAlign: "center",
        }}
      >
        <img
          src={pokemon.image}
          alt={pokemon.name}
          className="poke-modal-img"
          style={{ width: "150px" }}
        />

        <h2 style={{ textTransform: "capitalize", color: "#9C27B0" }}>
          {pokemon.name}
        </h2>

        <p>🌸 Altura: {pokemon.height}</p>
        <p>🍬 Peso: {pokemon.weight}</p>
        <p>⭐ Tipos: {pokemon.types.join(", ")}</p>

        <button
          onClick={onClose}
          style={{
            background: "#D980FA",
            border: "none",
            padding: "10px 20px",
            borderRadius: "15px",
            marginTop: "15px",
            color: "white",
            cursor: "pointer",
          }}
        >
          Cerrar
        </button>

        {/* ⭐ Animación kawaii */}
        <style>
          {`
            .poke-modal-img {
              animation: floatCute 3s ease-in-out infinite;
            }

            @keyframes floatCute {
              0% { transform: translateY(0); }
              50% { transform: translateY(-10px); }
              100% { transform: translateY(0); }
            }
          `}
        </style>
      </div>
    </div>
  );
}

export default PokemonModal;
