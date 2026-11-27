import { useState, useEffect } from "react";
import Header from "./components/Header";
import ConsultantList from "./components/ConsultantList";
import ConsultantForm from "./components/ConsultantForm";
import { consultantsInitiaux } from "./data/consultants";

function App() {
  // ===== STATE =====
  // La liste des consultants est un state : quand elle change, React ré-affiche l'écran.
  const [consultants, setConsultants] = useState(consultantsInitiaux);
  const [recherche, setRecherche] = useState("");
  const [technologie, setTechnologie] = useState("Toutes");

  // ===== useEffect (Partie 10) =====
  // S'exécute APRÈS le premier affichage. Le tableau [] = une seule fois.
  useEffect(() => {
    fetch("/consultants.json")
      .then((response) => response.json())
      .then((data) => console.log("Données reçues de l'API :", data));
  }, []);

  // ===== ACTIONS =====
  // On ne modifie JAMAIS le tableau directement : on en crée un nouveau (immutabilité).

  // Partie 4 : ajouter -> nouveau tableau = ancien tableau + nouveau consultant
  function ajouterConsultant(nouveauConsultant) {
    setConsultants([...consultants, { ...nouveauConsultant, id: Date.now() }]);
  }

  // Partie 3 : supprimer -> filter() garde tous les consultants sauf celui-là
  function supprimerConsultant(id) {
    setConsultants(consultants.filter((consultant) => consultant.id !== id));
  }

  // Partie 8 : changer la disponibilité -> map() + spread pour modifier un seul consultant
  function changerDisponibilite(id) {
    setConsultants(
      consultants.map((consultant) =>
        consultant.id === id
          ? { ...consultant, disponible: !consultant.disponible }
          : consultant
      )
    );
  }

  // ===== LISTE FILTRÉE (Parties 6 et 7) =====
  // Ce n'est PAS un state : on la calcule à chaque affichage à partir des states.
  const consultantsFiltres = consultants.filter((consultant) => {
    const texte = recherche.toLowerCase();
    const correspondRecherche =
      consultant.nom.toLowerCase().includes(texte) ||
      consultant.prenom.toLowerCase().includes(texte);

    const correspondTechnologie =
      technologie === "Toutes" || consultant.technologie === technologie;

    return correspondRecherche && correspondTechnologie;
  });

  // ===== AFFICHAGE (JSX) =====
  return (
    <div className="app">
      {/* Props : on passe la liste au Header pour qu'il calcule les compteurs */}
      <Header consultants={consultants} />

      <div className="filtres">
        <label>
          Recherche :
          <input
            type="text"
            placeholder="Rechercher un consultant…"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
        </label>

        <label>
          Technologie :
          <select value={technologie} onChange={(e) => setTechnologie(e.target.value)}>
            <option value="Toutes">Toutes</option>
            <option value="Java">Java</option>
            <option value="Angular">Angular</option>
            <option value="React">React</option>
          </select>
        </label>
      </div>

      {/* On passe des données ET des fonctions aux enfants via les props */}
      <ConsultantList
        consultants={consultantsFiltres}
        onSupprimer={supprimerConsultant}
        onChangerDisponibilite={changerDisponibilite}
      />

      <ConsultantForm onAjouter={ajouterConsultant} />
    </div>
  );
}

export default App;
