import ConsultantCard from "./ConsultantCard";

// Partie 2 : map() transforme chaque consultant en un composant ConsultantCard
function ConsultantList({ consultants, onSupprimer, onChangerDisponibilite }) {
  return (
    <div className="liste">
      {consultants.map((consultant) => (
        <ConsultantCard
          key={consultant.id} // key unique et stable : on utilise l'id, pas l'index
          consultant={consultant}
          onSupprimer={onSupprimer}
          onChangerDisponibilite={onChangerDisponibilite}
        />
      ))}
    </div>
  );
}

export default ConsultantList;
