// Partie 1 : composant qui affiche UN consultant reçu via les props
function ConsultantCard({ consultant, onSupprimer, onChangerDisponibilite }) {
  return (
    <div className="card">
      <h3>
        {consultant.prenom} {consultant.nom}
      </h3>
      <p>
        {consultant.technologie} - {consultant.experience} ans
      </p>

      {/* Rendu conditionnel avec l'opérateur ternaire */}
      <p className={consultant.disponible ? "disponible" : "indisponible"}>
        {consultant.disponible ? "Disponible" : "Indisponible"}
      </p>

      {/* L'enfant appelle les fonctions du parent en lui donnant l'id */}
      <button onClick={() => onChangerDisponibilite(consultant.id)}>Changer statut</button>
      <button onClick={() => onSupprimer(consultant.id)}>Supprimer</button>
    </div>
  );
}

export default ConsultantCard;
