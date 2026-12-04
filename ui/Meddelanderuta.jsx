export default function Meddelanderuta({ meddelande, typ = 'neutral' }) {
  return <div className={`meddelanderuta ${typ}`} role="status">{meddelande}</div>;
}
