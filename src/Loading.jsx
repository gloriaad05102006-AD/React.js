export default function Loading() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      marginTop: "40px"
    }}>
      <div className="pokemon-ball"></div>
      <p style={{ marginTop: "15px", fontSize: "18px", color: "#9C27B0" }}>
        ⚡ Cargando Pokémon...
      </p>

      <style>
        {`
        .pokemon-ball {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          border: 5px solid black;
          background: linear-gradient(white 50%, red 50%);
          position: relative;
          animation: spin 1s linear infinite;
        }
        .pokemon-ball::after {
          content: "";
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 20px;
          height: 20px;
          background: white;
          border-radius: 50%;
          border: 3px solid black;
        }

        @keyframes spin {
          0% { transform: rotate(0); }
          100% { transform: rotate(360deg); }
        }
        `}
      </style>
    </div>
  );
}
