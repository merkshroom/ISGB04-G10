export default function Rubrikrad({ osparadeAndringar }) {
  return (
    <header className="rubrikrad">
      <h1>Parkeringsavgifterna – Älvstranden Parkering</h1>
      {osparadeAndringar && <span>● Osparade ändringar</span>}
    </header>
  );
}
