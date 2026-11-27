// Partie 9 : les compteurs sont CALCULÉS depuis la liste, pas stockés dans des states
function Header({ consultants }) {
  const total = consultants.length;
  const disponibles = consultants.filter((consultant) => consultant.disponible).length;
  const indisponibles = total - disponibles;

  return (
    <header>
      <h1>Consultant Manager</h1>
      <p>
        Consultants : {total} | Disponibles : {disponibles} | Indisponibles : {indisponibles}
      </p>
    </header>
  );
}

export default Header;
