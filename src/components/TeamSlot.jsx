export default function TeamSlot({ pkm, onRemove }) {
  return (
    <div className="team-slot">
      {pkm ? (
        <>
          <img src={pkm.sprites.front_default} alt={pkm.name} />
          <h4>{pkm.name}</h4>
          <button onClick={onRemove}>Quitar</button>
        </>
      ) : (
        <span>Vacío</span>
      )}
    </div>
  );
}
