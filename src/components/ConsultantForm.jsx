import { useState } from "react";

// Parties 4 et 5 : formulaire contrôlé + validation
function ConsultantForm({ onAjouter }) {
  // Un state par champ : la valeur affichée vient du state (champ contrôlé)
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [technologie, setTechnologie] = useState("");
  const [experience, setExperience] = useState(0);
  const [disponible, setDisponible] = useState(true);

  // Un seul state pour toutes les erreurs : { nom: "...", prenom: "..." }
  const [erreurs, setErreurs] = useState({});

  function handleSubmit(e) {
    e.preventDefault(); // empêche le rechargement de la page

    // Partie 5 : validation
    const nouvellesErreurs = {};
    if (nom.trim() === "") nouvellesErreurs.nom = "Le nom est obligatoire.";
    if (prenom.trim() === "") nouvellesErreurs.prenom = "Le prénom est obligatoire.";
    if (technologie.trim() === "") nouvellesErreurs.technologie = "La technologie est obligatoire.";
    if (experience < 0) nouvellesErreurs.experience = "L'expérience doit être supérieure ou égale à 0.";

    setErreurs(nouvellesErreurs);

    // S'il y a au moins une erreur, on s'arrête là
    if (Object.keys(nouvellesErreurs).length > 0) return;

    // Sinon on envoie le consultant au parent (App)
    onAjouter({ nom, prenom, technologie, experience, disponible });

    // Réinitialisation du formulaire
    setNom("");
    setPrenom("");
    setTechnologie("");
    setExperience(0);
    setDisponible(true);
  }

  return (
    <form className="formulaire" onSubmit={handleSubmit}>
      <h2>Ajouter un consultant</h2>

      <label>
        Nom
        <input value={nom} onChange={(e) => setNom(e.target.value)} />
      </label>
      {erreurs.nom && <p className="erreur">{erreurs.nom}</p>}

      <label>
        Prénom
        <input value={prenom} onChange={(e) => setPrenom(e.target.value)} />
      </label>
      {erreurs.prenom && <p className="erreur">{erreurs.prenom}</p>}

      <label>
        Technologie
        <input value={technologie} onChange={(e) => setTechnologie(e.target.value)} />
      </label>
      {erreurs.technologie && <p className="erreur">{erreurs.technologie}</p>}

      <label>
        Expérience
        <input
          type="number"
          value={experience}
          onChange={(e) => setExperience(Number(e.target.value))}
        />
      </label>
      {erreurs.experience && <p className="erreur">{erreurs.experience}</p>}

      <label className="checkbox">
        <input
          type="checkbox"
          checked={disponible}
          onChange={(e) => setDisponible(e.target.checked)}
        />
        Disponible
      </label>

      <button type="submit">Ajouter</button>
    </form>
  );
}

export default ConsultantForm;
